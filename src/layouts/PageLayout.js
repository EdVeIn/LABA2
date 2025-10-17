import React from 'react';
import {Container} from '../components/Container.js'
import {Nav} from '../components/Navigation.js'

export function PageLayout({title="Hello World App", children, footer = "Евзютин 2025"}){
    return(
        <>
            <header className="header">
                <Container>
                    <h1>{title}</h1>
                </Container>
                <Nav />
            </header>

            <main>
                <Container>
                    {children}
                </Container>
            </main>

            <footer className="footer">
                <Container>
                    {footer}
                </Container>
            </footer>
        </>
    );
}
