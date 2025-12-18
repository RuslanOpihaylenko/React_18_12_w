import React, { useState } from "react";
import { TextInput } from "./TextInput";
import { CheckBox } from "./CheckBox";
import { SelectInput } from "./SelectInput";
import { Button } from "./Button";

export interface User {
login: string;
email: string;
gender: "male" | "female" | "";
country: string;
}


export interface Errors {
login?: string;
email?: string;
gender?: string;
country?: string;
}

const countries = ["Ukraine", "Poland", "Germany", "USA", "Canada"];


export const SignForm: React.FC = () => {
const [login, setLogin] = useState("");
const [email, setEmail] = useState("");
const [gender, setGender] = useState<"male" | "female" | "">("");
const [country, setCountry] = useState("");
const [errors, setErrors] = useState<Errors>({});

const validate = () => {
const e: Errors = {};
if (login.length < 5 || login.length > 10) e.login = "5–10 characters";
if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Invalid email";
if (!gender) e.gender = "Select gender";
if (!country) e.country = "Select country";
setErrors(e);
return Object.keys(e).length === 0;
};
const submit = () => {
if (validate()) alert(login + " " + email
    + " " + gender + " " + country);
};


return (
<div className="max-w-md mx-auto mt-10 p-6 rounded-2xl shadow-lg space-y-4">
<TextInput label="Login" value={login} error={errors.login} onChange={setLogin} />
<TextInput label="Email" value={email} error={errors.email} onChange={setEmail} />
<CheckBox value={gender} error={errors.gender} onChange={setGender} />
<SelectInput label="Country" value={country} options={countries} error={errors.country} onChange={setCountry} />
<Button onClick={submit} />
</div>
);
};