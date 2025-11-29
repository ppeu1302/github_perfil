import { useEffect, useState } from "react";
import styles from './ReposList.module.css';

const ReposList = ({ nomeUsuario }) => {
    const [repos, setRepos] = useState([]);
    const [estaCarregando, setEstaCarregando] = useState(true);
    const [deuErro, setDeuErro] = useState(false);

    useEffect(() => {
        setEstaCarregando(true);
        setDeuErro(false); // limpa erro anterior

        fetch(`https://api.github.com/users/${nomeUsuario}/repos`)
            .then(res => {
                if (!res.ok) {
                    throw new Error("Usuário não encontrado");
                }
                return res.json();
            })
            .then(resJson => {
                // Apenas aceita se for array
                if (Array.isArray(resJson)) {
                    setRepos(resJson);
                } else {
                    setDeuErro(true);
                }
                setEstaCarregando(false);
            })
            .catch(() => {
                setDeuErro(true);
                setEstaCarregando(false);
            });

    }, [nomeUsuario]);

    return (
        <div className="container">
            {estaCarregando && <h1>Carregando...</h1>}

            {!estaCarregando && deuErro && (
                <p style={{ color: "red", fontWeight: "bold" }}>
                    Usuário não encontrado.
                </p>
            )}

            {!estaCarregando && !deuErro && (
                <ul className={styles.list}>
                    {repos.map(({ id, name, language, html_url }) => (
                        <li className={styles.listItem} key={id}>
                            <div className={styles.itemName}>
                                <b>Nome: </b> {name}
                            </div>
                            <div className={styles.itemLanguage}>
                                <b>Linguagem: </b> {language}
                            </div>
                            <a
                                className={styles.itemLink}
                                target="_blank"
                                href={html_url}
                            >
                                Visitar no Github
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};



export default ReposList;