const form = document.getElementById('form')
const password = document.getElementById('password')
const confirmPassword = document.getElementById('confirm-password')

function checkPasswords() {
  if (confirmPassword.value !== password.value) {
    confirmPassword.setCustomValidity('Password does not match')
  } else {
    confirmPassword.setCustomValidity('')
  }

  return confirmPassword.checkValidity()
}

confirmPassword.addEventListener('input', (e) => {
  checkPasswords()
})

form.addEventListener('submit', (e) => {
  if (!checkPasswords()) {
    confirmPassword.reportValidity()
    e.preventDefault()
    console.log('do not send form')
  } else {
    e.preventDefault()
    console.log('send form')
  }
})