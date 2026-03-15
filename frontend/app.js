
// ===== NovaForge Preview Guard =====
const IS_PREVIEW = window.location.protocol === "about:";
if (IS_PREVIEW) {
  console.warn("Preview mode active: backend calls disabled");
}

// --- Backend and Database Conceptualization (Comments only, not functional) ---
        /*
        // Database Schema (Conceptual - MongoDB-like or SQL-like representation)

        // 1. Users Collection/Table
        // Stores user authentication and profile information.
        const UserSchema = {
            _id: "uniqueUserId123",      // Primary Key
            fullName: "John Doe",
            email: "john.doe@example.com", // Unique index, used for login
            passwordHash: "hashedPasswordString", // Stored securely
            membershipPlan: "premium",  // References MembershipPlan.name or _id
            registrationDate: "2023-10-27T10:00:00Z",
            lastLogin: "2023-10-27T10:30:00Z",
            role: "member",             // 'member', 'trainer', 'admin'
            isActive: true
        };

        // 2. Trainers Collection/Table
        // Stores trainer specific information.
        const TrainerSchema = {
            _id: "uniqueTrainerId456",
            userId: "uniqueUserId123_for_trainer", // Foreign key to Users table if trainer is also a user
            name: "Sarah Williams",
            specialization: ["Strength Training", "Weight Loss"],
            bio: "Experienced trainer with a passion for helping clients achieve their goals.",
            imageUrl: "https://example.com/trainer_sarah.jpg", // For file upload
            contactEmail: "sarah.w@elitefitness.com",
            socialLinks: {
                facebook: "https://fb.com/sarahw",
                instagram: "https://instagram.com/sarahw_fitness"
            }
        };

        // 3. Programs Collection/Table
        // Stores details about different fitness programs.
        const ProgramSchema = {
            _id: "uniqueProgramId789",
            name: "Strength Training",
            description: "Build muscle and increase strength.",
            imageUrl: "https://example.com/strength.jpg",
            difficulty: "Intermediate", // 'Beginner', 'Intermediate', 'Advanced'
            durationWeeks: 12
        };

        // 4. MembershipPlans Collection/Table
        // Stores details of available membership plans.
        const MembershipPlanSchema = {
            _id: "uniquePlanId012",
            name: "Premium", // 'Basic', 'Premium', 'VIP'
            price: 49.00,
            billingCycle: "monthly",
            features: [
                "Full Gym Access",
                "All Group Classes",
                "1 Personal Training Session"
            ],
            isActive: true
        };

        // 5. ContactMessages Collection/Table
        // Stores messages sent via the contact form.
        const ContactMessageSchema = {
            _id: "uniqueMessageId345",
            name: "Jane Smith",
            email: "jane.smith@example.com",
            subject: "Inquiry about personal training",
            message: "I'd like to know more...",
            timestamp: "2023-10-27T11:00:00Z",
            isRead: false
        };

        // Authentication & API Routes (Conceptual - Node.js/Express-like representation)

        // Base API URL (e.g., const API_BASE_URL = '/api';)

        // 1. User Registration (Signup)
        // Route: POST /api/auth/register
        // Request Body: { fullName, email, password, membershipPlan }
        // Logic:
        //   - Validate input (email format, password strength, required fields).
        //   - Check if email already exists in Users table.
        //   - Hash the password using bcrypt or similar.
        //   - Create a new user record in the Users table.
        //   - Generate a JWT token for the new user.
        //   - Respond with user data (excluding passwordHash) and token.

        // 2. User Login
        // Route: POST /api/auth/login
        // Request Body: { email, password }
        // Logic:
        //   - Validate input.
        //   - Find user by email in Users table.
        //   - Compare provided password with stored passwordHash using bcrypt.
        //   - If match, generate a JWT token.
        //   - Respond with user data (excluding passwordHash) and token.

        // 3. Protected Routes Example (e.g., Get User Profile)
        // Route: GET /api/user/profile
        // Authorization: Requires JWT token in 'Authorization: Bearer <token>' header.
        // Logic:
        //   - Middleware verifies JWT token.
        //   - Decodes user ID from token.
        //   - Fetches user data from Users table based on ID.
        //   - Respond with user profile data.

        // 4. Contact Form Submission
        // Route: POST /api/contact
        // Request Body: { name, email, subject, message }
        // Logic:
        //   - Validate input.
        //   - Save message to ContactMessages table.
        //   - Optionally send an email notification to admin.
        //   - Respond with success message.

        // File Upload (e.g., for Trainer images)
        // Route: POST /api/upload/trainer-image
        // Request Body: FormData with file
        // Logic:
        //   - Middleware for file upload (e.g., Multer in Node.js).
        //   - Save file to cloud storage (AWS S3, Google Cloud Storage) or local server.
        //   - Get URL of the uploaded file.
        //   - Update Trainer record with the new imageUrl.
        //   - Respond with the image URL.
        */
        // --- End of Backend and Database Conceptualization ---


        // Smooth scrolling for internal links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();

                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });

                // Optional: Close mobile nav if applicable (not implemented here)
            });
        });

        // Highlight active navigation link based on scroll position
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('nav ul li a');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (pageYOffset >= sectionTop - 100) { // Offset for header height
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').includes(current)) {
                    link.classList.add('active');
                }
            });
        });

        // Mock Authentication Functions (Frontend only - no actual backend calls)

        const loginMessage = document.getElementById('loginMessage');
        const signupMessage = document.getElementById('signupMessage');
        const contactMessageStatus = document.getElementById('contactMessageStatus');

        document.getElementById('loginForm').addEventListener('submit', function(event) {
            event.preventDefault();
            const email = this.elements.loginEmail.value;
            const password = this.elements.loginPassword.value;

            loginMessage.style.color = 'red';
            loginMessage.textContent = `Attempting to log in user '${email}'... (Simulated)`;

            // Simulate API call delay
            setTimeout(() => {
                if (email === "test@example.com" && password === "password123") {
                    loginMessage.style.color = 'green';
                    loginMessage.textContent = 'Login successful! Redirecting... (Simulated)';
                    console.log(`[Frontend] Simulated Login: User '${email}' logged in.`);
                    // In a real app, you'd store the token, redirect, etc.
                } else {
                    loginMessage.style.color = 'red';
                    loginMessage.textContent = 'Login failed. Invalid credentials. (Simulated)';
                    console.error(`[Frontend] Simulated Login: Failed for '${email}'.`);
                }
            }, 1500);
        });

        document.getElementById('signupForm').addEventListener('submit', function(event) {
            event.preventDefault();
            const fullName = this.elements.signupName.value;
            const email = this.elements.signupEmail.value;
            const password = this.elements.signupPassword.value;
            const confirmPassword = this.elements.signupConfirmPassword.value;
            const membershipPlan = this.elements.membershipPlan.value;
            const termsAgreed = this.elements.terms.checked;

            if (password !== confirmPassword) {
                signupMessage.style.color = 'red';
                signupMessage.textContent = 'Passwords do not match.';
                return;
            }
            if (!termsAgreed) {
                signupMessage.style.color = 'red';
                signupMessage.textContent = 'You must agree to the Terms and Conditions.';
                return;
            }

            signupMessage.style.color = 'green';
            signupMessage.textContent = `Registering user '${email}' with plan '${membershipPlan}'... (Simulated)`;

            // Simulate API call delay
            setTimeout(() => {
                // In a real application, this would send data to a backend '/api/auth/register' endpoint.
                // The backend would handle password hashing, saving to DB, and generating a token.
                console.log(`[Frontend] Simulated Signup Request:
                    Full Name: ${fullName}
                    Email: ${email}
                    Password: ${password} (would be hashed by backend)
                    Membership Plan: ${membershipPlan}`);

                signupMessage.style.color = 'green';
                signupMessage.textContent = 'Registration successful! Please login. (Simulated)';
                this.reset(); // Clear the form
                // In a real app, might redirect to login page or show a success modal.
            }, 2000);
        });

        document.getElementById('contactForm').addEventListener('submit', function(event) {
            event.preventDefault();
            const name = this.elements.contactName.value;
            const email = this.elements.contactEmail.value;
            const subject = this.elements.contactSubject.value;
            const message = this.elements.contactMessage.value;

            contactMessageStatus.style.color = 'black';
            contactMessageStatus.textContent = `Sending message from ${name}... (Simulated)`;

            // Simulate API call delay
            setTimeout(() => {
                // In a real application, this would send data to a backend '/api/contact' endpoint.
                // The backend would save the message to the database and potentially notify administrators.
                console.log(`[Frontend] Simulated Contact Form Submission:
                    Name: ${name}
                    Email: ${email}
                    Subject: ${subject}
                    Message: ${message}`);

                contactMessageStatus.style.color = 'green';
                contactMessageStatus.textContent = 'Your message has been sent successfully! (Simulated)';
                this.reset(); // Clear the form
            }, 1500);
        });