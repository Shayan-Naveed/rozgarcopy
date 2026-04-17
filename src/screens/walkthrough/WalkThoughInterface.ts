export interface Subscriber {
    status:     number;
    returnCode: number;
    message:    string;
    error:      boolean;
    results:    Results;
}

export interface Results {
    id:             number;
    msisdn:         number;
    name:           string;
    email:          string;
    gender:         string;
    dob:            string;
    address:        string;
    martial_status: string;
    channel:        string;
}


export interface GenerateToken {
    status:       number;
    access_token: string;
    token_type:   string;
    expires_in:   number;
}


export interface AuthToken {
    status:  number;
    message: string;
}






