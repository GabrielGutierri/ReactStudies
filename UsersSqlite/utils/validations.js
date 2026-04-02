export function validateEmail(email) {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
}

export function validatePassword(password) {
    const regex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]+$/;
    return regex.test(password);
}
