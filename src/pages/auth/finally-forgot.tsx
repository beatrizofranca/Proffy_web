import { Finaly } from "../../components/finally";

export function FinallyForgot(){
  return <Finaly
               title="Redefinição enviada!"
               subtitle="Boa, agora é só checar o e-mail que foi enviado para você<br />redefinir sua senha e aproveitar os estudos."
               titleButton="Voltar ao login"
               path="/sign-in"
               />
}