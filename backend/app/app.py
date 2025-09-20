from flask import Flask, Blueprint, session, request, response

app = Flask(__name__)

@app.route("/", methods=("GET"))
def Hello():
    return "Hello GET"

@app.route("/", methods=("POST"))
def HelloPost():
    return "Hello POST"

@app.route("/ping")
def ping():
    return "Pinged"

def CreateUser():
    name = name
    