<?php
// Simple contact endpoint
// Expects: name, email, company (optional), message
// Returns JSON: { success: bool, message: string }

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  echo json_encode(['success' => true]);
  exit;
}

function respond($ok, $msg, $code = 200) {
  http_response_code($code);
  echo json_encode(['success' => $ok, 'message' => $msg]);
  exit;
}

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$company = trim($_POST['company'] ?? '');
$message = trim($_POST['message'] ?? '');
// tracking fields
$utm_source = trim($_POST['utm_source'] ?? '');
$utm_medium = trim($_POST['utm_medium'] ?? '');
$utm_campaign = trim($_POST['utm_campaign'] ?? '');
$utm_term = trim($_POST['utm_term'] ?? '');
$utm_content = trim($_POST['utm_content'] ?? '');
$page_url = trim($_POST['page_url'] ?? '');
$referrer = trim($_POST['referrer'] ?? '');
$user_agent_form = trim($_POST['user_agent'] ?? '');
// honeypot
$hp = trim($_POST['hp'] ?? '');

// if honeypot filled, silently succeed
if ($hp !== '') {
  respond(true, 'Thanks!');
}

if ($name === '' || $email === '') {
  respond(false, 'Name and email are required.', 400);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  respond(false, 'Invalid email address.', 400);
}

$to = getenv('CONTACT_TO') ?: 'decentrajeev55@gmail.com';
$subject = 'New Website Contact Request';
$ip = $_SERVER['REMOTE_ADDR'] ?? '';
$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
$ts = date('c');
$body = "Name: $name\nEmail: $email\nCompany: $company\n\nMessage:\n$message\n\n-- Meta --\nIP: $ip\nTime: $ts\nUA: $ua\nReferrer: $referrer\nPage: $page_url\n\n-- UTM --\nSource: $utm_source\nMedium: $utm_medium\nCampaign: $utm_campaign\nTerm: $utm_term\nContent: $utm_content\n";
$headers = 'From: no-reply@gmsfacilities.co.in' . "\r\n" .
           'Reply-To: ' . $email . "\r\n" .
           'X-Mailer: PHP/' . phpversion();

// Fire-and-forget Google Sheets logging if webhook configured
$webhook = getenv('GSHEET_WEBHOOK') ?: 'https://script.google.com/macros/s/AKfycbzTqEApQkft_Yu4SappBj2jqg-0K5L8FWgpnvE0Ci4pSgLAo_qYFZ675R-3fhZB05U7/exec';
if ($webhook) {
  try {
    $payload = json_encode([
      'name' => $name,
      'email' => $email,
      'company' => $company,
      'message' => $message,
      'ip' => $ip,
      'userAgent' => $ua,
      'timestamp' => $ts,
      'referrer' => $referrer,
      'page_url' => $page_url,
      'utm_source' => $utm_source,
      'utm_medium' => $utm_medium,
      'utm_campaign' => $utm_campaign,
      'utm_term' => $utm_term,
      'utm_content' => $utm_content,
    ]);
    $ch = curl_init($webhook);
    curl_setopt($ch, CURLOPT_POST, 1);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
    curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT_MS, 1200);
    curl_exec($ch);
    curl_close($ch);
  } catch (Exception $e) {
    // ignore webhook failures
  }
}

$sent = @mail($to, $subject, $body, $headers);
if ($sent) {
  respond(true, 'Thanks! Your request has been sent.');
} else {
  respond(false, 'Unable to send at the moment. Please email info@gmsfacilities.co.in or try again later.', 500);
}
