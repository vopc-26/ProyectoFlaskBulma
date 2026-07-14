# Importamos Flask y algunas herramientas adicionales
from flask import Flask, render_template, request, flash

# Creamos la aplicación Flask
app = Flask(__name__)

# Esta clave permite utilizar mensajes flash
app.secret_key = "clave_secreta_sencilla"


# Ruta de la página de index
@app.route("/")
def inicio():
    return render_template("index.html")

# Ruta de la página de frameworks
@app.route("/frameworks")
def frameworks():
    return render_template("frameworks.html")


# Ruta de la página acerca de
@app.route("/acerca")
def acerca():
    return render_template("acerca.html")


# Ruta de la página de contacto
# GET muestra el formulario
# POST recibe la información enviada
@app.route("/contacto", methods=["GET", "POST"])
def contacto():

    # Verificamos si el formulario fue enviado
    if request.method == "POST":

        # Guardamos los datos del formulario
        nombre = request.form.get("nombre")
        correo = request.form.get("correo")
        mensaje = request.form.get("mensaje")

        # Revisamos que todos los campos tengan información
        if nombre and correo and mensaje:
            flash(
                f"Gracias, {nombre}. Tu mensaje fue enviado correctamente.",
                "success"
            )
        else:
            flash(
                "Por favor, completa todos los campos.",
                "danger"
            )

    return render_template("contacto.html")


# Iniciamos el servidor
if __name__ == "__main__":
    app.run(debug=True)