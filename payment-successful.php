<?php
date_default_timezone_set("America/Chicago");  
$phpSelf = filter_input(INPUT_SERVER, 'PHP_SELF', FILTER_SANITIZE_URL);

// if(isset/)
if(!isset($_REQUEST['TOKEN'])){
	header('location:/');
	exit();
}
$token=$_REQUEST['TOKEN'];
$curl = curl_init();
curl_setopt_array($curl, array(
	// CURLOPT_URL => "https://crm.deskpickle.com/api/leads/$token",
	CURLOPT_URL => "https://crm.deskpickle.com/api/leads/$token",
	CURLOPT_RETURNTRANSFER => true,
	CURLOPT_ENCODING => "",
	CURLOPT_MAXREDIRS => 10,
	CURLOPT_TIMEOUT => 30,
	CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
	CURLOPT_CUSTOMREQUEST => "GET",
	CURLOPT_HTTPHEADER => array(
		'Content-Type: application/json',
	),
	));

	$response = curl_exec($curl);
	// var_dump($response);
	$err = curl_error($curl);
	
	curl_close($curl);
$dataLeads=json_decode($response);
	// var_dump($dataLeads,$err);
	// die();
if ($response=="") {
		header('location:/');
		exit();
}
	$lead_id = $dataLeads->id;
	$user_id = $dataLeads->user_id;
	$fname = $dataLeads->fname;
	$lname = $dataLeads->lname;
	$phonenumber = $dataLeads->phonenumber;
	$email = $dataLeads->email;
	$amount = $dataLeads->amount;
	$currency = $dataLeads->currency;
       $agreement = $dataLeads->agreements[0] ?? null;
    $agreement_accepted = $agreement->accepted_at ?? null;
	// $portal_ids = $dataLeads->portal_ids;
	// var_dump($dataLeads);
	$_SESSION['setprice'] = $amount;
	$_SESSION['user_id'] = $user_id;
	$_SESSION['lead_id'] = $dataLeads->id;
	$_SESSION['name'] = $dataLeads->fname." ".$dataLeads->lname;

	if($currency == "USD"){
        $symbol = "$";
    }
    elseif($currency == "GBP"){
        $symbol = "£";
    }
    elseif($currency == "AUD"){
        $symbol = "A$";
    }
    elseif($currency == "CAD"){
        $symbol = "C$";
    }
    elseif($currency == "EUR"){
        $symbol = "€";
    }
?>
<!DOCTYPE html>
<html lang="en-US">
<head>
<?php 
if (isset($_SERVER['HTTPS'])) {
	$requesMet = "https";
}else{
	$requesMet = "http";
}
?>
<base href="<?php echo $requesMet.'://'.$_SERVER['HTTP_HOST'].'/' ?>">
<title>Payment Successful || Christian World Press</title>
<meta name="description" content="Thank you for your payment to Christian World Press"> 
<link rel="icon" type="image/png" href="favicon/favicon-32x32.png">
<link rel="icon" type="image/x-icon" href="favicon/favicon-32x32.png">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap" rel="stylesheet">
<?php include_once('includes/styles.php');?>
   
<style>
    body {
        font-family: "DM Sans", sans-serif;
        font-optical-sizing: auto;
        font-style: normal;
        background-color: #f8f9fa;
        color: #333;
    }
    .account-alert {
        border-radius: 5px;
        padding: 15px;
        margin-bottom: 30px;
    }
    .page-header {
        text-align: center;
        margin: 40px 0;
    }
    .page-title {
        font-size: 2.2rem;
        font-weight: 600;
        margin-bottom: 10px;
        color: #2ecc71;
    }
    .page-subtitle {
        font-size: 1.5rem;
        font-weight: 500;
        margin-bottom: 10px;
    }
    .page-description {
        font-size: 1.1rem;
        color: #555;
        padding: 0% 10%;
    }
    .success-card {
        background-color: white;
        border-radius: 8px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        padding: 35px;
        margin-bottom: 30px;
    }
    .card-header {
        border-bottom: 1px solid #eee;
        padding-bottom: 15px;
        margin-bottom: 20px;
        background-color: #ecfff1;
        padding: 15px;
        border-radius: 8px !important;
    }
    .review-card {
        background-color: white;
        border-radius: 8px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        padding: 20px;
        margin-bottom: 25px;
        text-align: center;
    }
    .stars {
        color: #ffc107;
        font-size: 18px;
        margin-bottom: 10px;
    }
    .review-text {
        font-size: 0.95rem;
        color: #555;
        font-style: italic;
        margin-bottom: 10px;
    }
    .reviewer {
        font-weight: 600;
        font-size: 0.9rem;
        color: #333;
    }
    .reviewer-company {
        font-size: 0.8rem;
        color: #777;
    }
    .success-icon {
        font-size: 60px;
        color: #2ecc71;
        margin-bottom: 20px;
    }
    .ceo-message {
        font-size: 1.1rem;
        line-height: 1.6;
        color: #444;
        margin-bottom: 25px;
    }
    .ceo-signature {
        font-family: 'Brush Script MT', cursive;
        font-size: 1.8rem;
        color: #333;
        margin-top: 20px;
    }
    .ceo-name {
        font-weight: 600;
        margin-bottom: 5px;
    }
    .ceo-title {
        font-size: 0.9rem;
        color: #666;
        margin-bottom: 15px;
    }
    .company-website {
        color: #000;
        text-decoration: none;
        font-weight: 500;
    }
    .company-website:hover {
        text-decoration: underline;
    }
    .payment-details {
        background-color: #f9f9f9;
        border-radius: 8px;
        padding: 20px;
        margin-top: 30px;
    }
    .payment-details h4 {
        color: #333;
        margin-bottom: 15px;
        font-weight: 600;
    }
    .payment-detail-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 10px;
        padding-bottom: 10px;
        border-bottom: 1px solid #eee;
    }
    .payment-detail-row:last-child {
        border-bottom: none;
    }
    .detail-label {
        font-weight: 500;
        color: #555;
    }
    .detail-value {
        font-weight: 600;
        color: #333;
    }
    .btn-home {
        background-color: #2ecc71;
        color: white;
        border: none;
        padding: 12px 25px;
        border-radius: 4px;
        font-weight: 600;
        margin-top: 25px;
        display: inline-block;
        text-decoration: none;
    }
    .btn-home:hover {
        background-color: #27ae60;
        color: white;
        text-decoration: none;
    }
       .btn-home2 {
        background-color: #007bff;
        color: white;
        border: none;
        padding: 12px 25px;
        border-radius: 4px;
        font-weight: 600;
        margin-top: 25px;
        display: inline-block;
        text-decoration: none;
    }
    .btn-home2:hover {
        background-color: #007bff96;
        color: white;
        text-decoration: none;
    }
    .logoa {
        width: 15%;
    }
    .desk-hide {
        display: none;
    }
    /* Celebration Effects */
        .celebration-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1000;
        }
        
        .confetti {
            position: absolute;
            width: 10px;
            height: 10px;
            background: #ff6b6b;
            animation: confetti-fall 3s linear infinite;
        }
        
        .confetti:nth-child(odd) {
            background: #4ecdc4;
            width: 8px;
            height: 8px;
            animation-duration: 2.5s;
        }
        
        .confetti:nth-child(even) {
            background: #45b7d1;
            width: 6px;
            height: 6px;
            animation-duration: 3.5s;
        }
        
        .confetti:nth-child(3n) {
            background: #f9ca24;
            width: 12px;
            height: 4px;
            border-radius: 2px;
        }
        
        @keyframes confetti-fall {
            0% {
                transform: translateY(-100vh) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
        
        .firework {
            position: absolute;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            animation: firework-burst 1.2s ease-out forwards;
        }
        
        @keyframes firework-burst {
            0% {
                transform: translate(0, 0) scale(0);
                opacity: 1;
            }
            20% {
                transform: translate(var(--dx, 0), var(--dy, 0)) scale(1);
                opacity: 1;
            }
            100% {
                transform: translate(var(--dx, 0), var(--dy, 0)) scale(0);
                opacity: 0;
            }
        }
        
        .firework-particle {
            position: absolute;
            width: 4px;
            height: 4px;
            border-radius: 50%;
            pointer-events: none;
        }
    @media (max-width: 768px) {
        .review-section {
            margin-top: 30px;
        }
        .mob-hide {
            display: none !important;
        }
        .logoa {
            width: 47%;
        }
        .desk-hide {
            display: block;
        }
        .page-description {
            padding: 0% 6%;
        }
        .success-card {
            padding: 20px;
        }
    }
</style>
</head>
<body>
<!-- Celebration Effects -->
<div class="celebration-container" id="celebrationContainer"></div>
<div class="container">
    <!-- Logo Header -->
    <div class="account-alert">
        <div class="text-center">
           <img class="img-fluid logoa" src="img/logo.png" alt="Christian World Press">
        </div>
    </div>

    <!-- Page Header -->
    <div class="page-header">
        <h1 class="page-title">Payment Successful!</h1>
        <h2 class="page-subtitle">Thank you for your payment, <span style="text-transform: capitalize;"><?php echo $fname; ?> <?php echo $lname; ?></span></h2>
        <p class="page-description">Your transaction has been completed successfully. A receipt has been emailed to you at <?php echo $email; ?>.</p>
    </div>

    <div class="row justify-content-center">
        <div class="col-md-10">
            <div class="success-card">
                <div class="card-header text-center">
                    <h3>A Message From Our CEO</h3>
                </div>

                <!-- CEO Message -->
                <div class="ceo-message">
                    <p><b>Thanks for trusting Christian World Press!</b></p>
                    
                   <p>As a self-publishing company powered by passionate authors like you, your trust means the world to us.</p>
                    
                    <p>For over a decade, we've had the honor of helping countless writers turn their stories into published works. Whether it’s your first book or your next masterpiece, we’re thrilled to be part of your journey.
                    If you ever need assistance or just want to talk about your next steps, feel free to reach out to me directly at <a style="color:#000;font-weight:600" href="mailto:authorrelations@christianworldpress.com">authorrelations@christianworldpress.com</a>. I’m always here to help.</p>
                    
                    <p>Thanks again, and welcome to the Christian World Press family!</p>
                    
                    <div class="ceo-signature">Steven</div>
                    <div class="ceo-name">Steven</div>
                    <div class="ceo-title">CEO of Christian World Press</div>
                    <a href="https://www.christianworldpress.com/" class="company-website">christianworldpress.com</a>
                </div>

                <!-- Payment Details -->
                <div class="payment-details">
                    <h4>Payment Details</h4>
                    <!-- <div class="payment-detail-row">
                        <span class="detail-label">Transaction ID:</span>
                        <span class="detail-value"><?php echo 'TXN'.time(); ?></span>
                    </div> -->
                    <div class="payment-detail-row">
                        <span class="detail-label">Amount Paid:</span>
                        <span class="detail-value"><?php echo $symbol.' '.$amount; ?></span>
                    </div>
                    <div class="payment-detail-row">
                        <span class="detail-label">Payment Date:</span>
                        <span class="detail-value"><?php echo date('F d, Y'); ?></span>
                    </div>
                    <div class="payment-detail-row">
                        <span class="detail-label">Payment Method:</span>
                        <span class="detail-value">Credit Card</span>
                    </div>
                </div>

                <div class="text-center">
                    <a href="/" class="btn btn-home">Return to Homepage</a>
     <?php if ($dataLeads->status === 'paid' && $agreement_accepted != null): ?>
                        <button type="button" class="btn btn-home2 download-agreement-btn" onclick="signedAgreement('<?php echo $lead_id; ?>')"><i class="fas fa-download mr-1"></i>Signed Agreement</button>
                    <?php else: ?>
                        <button type="button" class="btn btn-home2 download-agreement-btn" onclick="downloadAgreement('<?php echo $token; ?>')"><i class="fas fa-download mr-1"></i>Download Agreement</button>
                    <?php endif; ?>
                </div>
            </div>
        </div>
    </div>
    
</div>

<!-- Bootstrap JS Bundle with Popper -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
<script>
        // Confetti Animation
        function createConfetti() {
            const container = document.getElementById('celebrationContainer');
            const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#2ecc71', '#e74c3c'];
            
            for (let i = 0; i < 50; i++) {
                const confetti = document.createElement('div');
                confetti.classList.add('confetti');
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 3 + 's';
                confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
                container.appendChild(confetti);
                
                // Remove confetti after animation
                setTimeout(() => {
                    if (confetti.parentNode) {
                        confetti.parentNode.removeChild(confetti);
                    }
                }, 5000);
            }
        }
        
        // Firework Effect
        function createFirework(x, y) {
            const container = document.getElementById('celebrationContainer');
            const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#2ecc71', '#e74c3c', '#9b59b6'];
            
            // Create center burst
            for (let i = 0; i < 16; i++) {
                const particle = document.createElement('div');
                particle.classList.add('firework-particle');
                
                const color = colors[Math.floor(Math.random() * colors.length)];
                particle.style.backgroundColor = color;
                particle.style.boxShadow = `0 0 6px ${color}`;
                
                // Position at click point
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                
                // Calculate random direction
                const angle = (360 / 16) * i + Math.random() * 22.5;
                const velocity = 60 + Math.random() * 40;
                const radian = angle * Math.PI / 180;
                
                const deltaX = Math.cos(radian) * velocity;
                const deltaY = Math.sin(radian) * velocity;
                
                // Animate the particle
                particle.animate([
                    {
                        transform: 'translate(0, 0) scale(0)',
                        opacity: 1
                    },
                    {
                        transform: `translate(${deltaX}px, ${deltaY}px) scale(1)`,
                        opacity: 1,
                        offset: 0.7
                    },
                    {
                        transform: `translate(${deltaX}px, ${deltaY + 30}px) scale(0)`,
                        opacity: 0
                    }
                ], {
                    duration: 1000 + Math.random() * 500,
                    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                });
                
                container.appendChild(particle);
                
                // Remove particle after animation
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 1500);
            }
            
            // Create secondary smaller burst
            setTimeout(() => {
                for (let i = 0; i < 8; i++) {
                    const particle = document.createElement('div');
                    particle.classList.add('firework-particle');
                    particle.style.width = '3px';
                    particle.style.height = '3px';
                    
                    const color = colors[Math.floor(Math.random() * colors.length)];
                    particle.style.backgroundColor = color;
                    particle.style.boxShadow = `0 0 4px ${color}`;
                    
                    particle.style.left = (x + Math.random() * 40 - 20) + 'px';
                    particle.style.top = (y + Math.random() * 40 - 20) + 'px';
                    
                    const angle = Math.random() * 360;
                    const velocity = 30 + Math.random() * 20;
                    const radian = angle * Math.PI / 180;
                    
                    const deltaX = Math.cos(radian) * velocity;
                    const deltaY = Math.sin(radian) * velocity;
                    
                    particle.animate([
                        {
                            transform: 'translate(0, 0) scale(1)',
                            opacity: 0.8
                        },
                        {
                            transform: `translate(${deltaX}px, ${deltaY + 20}px) scale(0)`,
                            opacity: 0
                        }
                    ], {
                        duration: 800,
                        easing: 'ease-out'
                    });
                    
                    container.appendChild(particle);
                    
                    setTimeout(() => {
                        if (particle.parentNode) {
                            particle.parentNode.removeChild(particle);
                        }
                    }, 800);
                }
            }, 200);
        }
        
        // Initialize animations on page load
        document.addEventListener('DOMContentLoaded', function() {
            // Start confetti immediately
            createConfetti();
            
            // Create more confetti bursts
            setTimeout(() => createConfetti(), 1000);
            setTimeout(() => createConfetti(), 2000);
            
            // Random fireworks
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    createFirework(
                        Math.random() * window.innerWidth,
                        Math.random() * window.innerHeight * 0.5
                    );
                }, i * 400);
            }
            
            // Add click celebration anywhere on the page
            document.addEventListener('click', function(e) {
                // Prevent fireworks on button clicks to avoid interference
                if (!e.target.closest('.btn-home') && !e.target.closest('a')) {
                    createFirework(e.clientX, e.clientY);
                }
            });
            
        });
    
    </script>
       <script>
    function downloadAgreement(token) {
        const btn = event.target;
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Downloading...';
        btn.disabled = true;
        const baseUrl = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'https://crm.deskpickle.com' : 'https://crm.deskpickle.com';
        const downloadUrl = `${baseUrl}/api/leads/${token}/download-agreement`;
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = true;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => {
            btn.innerHTML = originalHtml;
            btn.disabled = false;
        }, 2000);
    }
    function signedAgreement(lead_id) {
        const btn = event.target;
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Downloading...';
        btn.disabled = true;
        const baseUrl = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'https://crm.deskpickle.com' : 'https://crm.deskpickle.com';
        const downloadUrl = `${baseUrl}/api/payments/${lead_id}/signed-agreement`;
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = true;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => {
            btn.innerHTML = originalHtml;
            btn.disabled = false;
        }, 2000);
    }
    </script>
<!-- Start of LiveChat (www.livechat.com) code -->
<script>
    window.__lc = window.__lc || {};
    window.__lc.license = 18940913;
    window.__lc.integration_name = "manual_onboarding";
    window.__lc.product_name = "livechat";
    ;(function(n,t,c){function i(n){return e._h?e._h.apply(null,n):e._q.push(n)}var e={_q:[],_h:null,_v:"2.0",on:function(){i(["on",c.call(arguments)])},once:function(){i(["once",c.call(arguments)])},off:function(){i(["off",c.call(arguments)])},get:function(){if(!e._h)throw new Error("[LiveChatWidget] You can't use getters before load.");return i(["get",c.call(arguments)])},call:function(){i(["call",c.call(arguments)])},init:function(){var n=t.createElement("script");n.async=!0,n.type="text/javascript",n.src="https://cdn.livechatinc.com/tracking.js",t.head.appendChild(n)}};!n.__lc.asyncInit&&e.init(),n.LiveChatWidget=n.LiveChatWidget||e}(window,document,[].slice))
</script>
<noscript><a href="https://www.livechat.com/chat-with/18940913/" rel="nofollow">Chat with us</a>, powered by <a href="https://www.livechat.com/?welcome" rel="noopener nofollow" target="_blank">LiveChat</a></noscript>
<!-- End of LiveChat code -->
</body>
</html>
