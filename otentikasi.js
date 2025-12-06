function loginUser() {
    const uname = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    const validUser = "ahmad2017";
    const validPass = "integrity";

    if (uname === validUser && pass === validPass) {
        alert("Login Sukses");

        document.write("<h1>Login Sukses</h1>");
        return false;
    } else {
        alert("Login Gagal! Username atau password salah. ");
        return false;
    }
}