import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";

export interface GetWeatherDbEntry {
    username: string,
    updatedAt: string,

    feelLike: number,
    temp: number,
    humidity: number,
    wind: number
}

export interface IGetWeatherDb {
    getUsernameDataAsync(username: string): Promise<GetWeatherDbEntry | null>;
    saveUsernameDataAsync(request: GetWeatherDbEntry): Promise<void>;
}

export class GetWeatherDb implements IGetWeatherDb {
    private static readonly TableName = "Lambda-Node-First-Table";
    private readonly _ddb: DynamoDBDocumentClient;

    constructor() {
        const client = new DynamoDBClient({});
        this._ddb = DynamoDBDocumentClient.from(client);
    }

    public async getUsernameDataAsync(username: string): Promise<GetWeatherDbEntry | null> {
        const command = new GetCommand({
            TableName: GetWeatherDb.TableName,
            Key: {
                username: username
            }
        });

        const response = await this._ddb.send(command);
        if (!response.Item) {
            return null
        }
        return response.Item as GetWeatherDbEntry;
    }


    public async saveUsernameDataAsync(request: GetWeatherDbEntry): Promise<void> {
        const command = new PutCommand({
            TableName: GetWeatherDb.TableName,
            Item: {
                username: request.username,
                updatedAt: request.updatedAt,
                feelLike: request.feelLike,
                temp: request.temp,
                humidity: request.humidity,
                wind: request.wind
            }
        });

        await this._ddb.send(command);
    }
}