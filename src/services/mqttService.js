

//importar do pacote mqtt-paho a classe client
import {Client} from 'paho-mqtt' 

let client; //variavel global para guardar a instancia do cliente mqtt

export const connectMQTT = (onMessageReceived) => {
    //usar wss na porta 8884
    client = new Client('broker.hivemq.com', 8884, '/mqtt', 'reactClient' + Math.random());
        //callback quando a Conexão for perdida
     client.onConnectionLost = (responseObject) => {
        console.log('Conexão Perdida: ' + responseObject); 
    };
//define o handler para a chegada de novas mensagens
client.onMessageArrived = (message) => {
     //Ao receber a mensagem, repassa para seu callback o topico e o payload
        onMessageReceived(message.destination, message.payloadString);
     
      
    };
//inicia a conexão e subscribe nos topicos
client.connect({
    useSSL:true,
    onSuccess: () => {
        console.log('MQTT Conectado via WSS!');

        //subscribe nos topicos
        client.subscribe('AnaChiaramonte/resp_enviada');
        client.subscribe('AnaChiaramonte/resultado');
        client.subscribe('AnaChiaramonte/statusAluno');

    },
 onFailure: (err) => console.log('Erro MQTT: ' + err) 
});
    }

export const publishMessage = (topic, payload) => {
    if(!client) return; //verifica se o cliente está conectado

    const message = new window.Paho.MQTT.Message(payload);
    message.destinationName = topic; //define o topico da mensagem
    client.send(message); //envia a mensagem

    
};