import { validatePassword } from "./service/PasswordService"; 

const commonPasswords: string[] = ["123456", "password", "qwerty", "admin"];

const form = document.getElementById('registerForm') as HTMLFormElement;
const usernameInput = document.getElementById('username') as HTMLInputElement;
const passwordInput = document.getElementById('password') as HTMLInputElement;
const togglePasswordButton = document.getElementById('togglePassword') as HTMLButtonElement;

const notificationBanner = document.getElementById('notificationBanner') as HTMLDivElement;

togglePasswordButton.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  togglePasswordButton.textContent = isPassword ? '🙈' : '👁️';
});

form.addEventListener('submit', (event: SubmitEvent) => {
  event.preventDefault(); 

  const username = usernameInput.value;
  const password = passwordInput.value;

  const result = validatePassword(password, username, commonPasswords);

  notificationBanner.className = 'notification-banner';

  if (!result.isValid) {
    notificationBanner.classList.add('error');
    notificationBanner.textContent = result.error ?? "Invalid password";
  } else {
    notificationBanner.classList.add('success');
    notificationBanner.textContent = "A secure and valid password!";
    
    form.reset();
    togglePasswordButton.textContent = '👁️';
    passwordInput.type = 'password';
  }
});