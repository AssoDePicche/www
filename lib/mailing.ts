import emailjs from '@emailjs/browser';

import { type Either, left, right } from '@lib/either';

const SERVICE_ID: string = 'service_s90agve';

const TEMPLATE_ID: string = 'template_7dfi4rl';

const PUBLIC_KEY: string = 'Jir8Bfu410gUo_zvx';

interface EmailConfig {
    serviceId: string;
    templateId: string;
    publicKey: string;
}

const getEmailConfig = (): Either<string, EmailConfig> => {
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;

    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
        return left('Configuração do EmailJS ausente');
    }

    return right({ serviceId, templateId, publicKey });
};

export const sendEmail = async (body: string, from: string, subject: string): Promise<Either<string, string>> => {
    const config = getEmailConfig();

    if (config.isLeft()) {
        return left(config.value);
    }

    const { serviceId, templateId, publicKey } = config.value;

    const options = {
        limitRate: {
            id: 'app',
            throttle: 60000,
        },
        publicKey: publicKey,
    };

    const templateParams = {
        email: from,
        message: body,
        name: from,
        title: subject,
    };

    return await emailjs.send(serviceId, templateId, templateParams, options).then(
        (response) => {
            return right(response.text);
        },
        (error) => {
            return left((error as Error).message || 'Não foi possível enviar o email');
        },
    );
};
