<?php
  $name = $_POST['name'];
  $contactNumber = $_POST['contactNumber'];
  $email = $_POST['email'];
  $pickUpLocation = $_POST['pickUpLocation'];
  $dropOffLocation = $_POST['dropOffLocation'];
  $subject = $_POST['subject'];
  $details = $_POST['details'];

  $to = 'info@rgautorecovery.com';
  $headers = 'From: ' . $email . '\r\n' .
              'Reply-To: ' . $email . '\r\n' .
              'X-Mailer: PHP/' . phpversion();

  $message = "
    Name: $name\n
    Contact Number: $contactNumber\n
    Email: $email\n
    Pick Up Location: $pickUpLocation\n
    Drop Off Location: $dropOffLocation\n
    Subject: $subject\n
    Details: $details\n
  ";

  mail($to, $subject, $message, $headers);

  echo 'Email sent successfully!';
?>