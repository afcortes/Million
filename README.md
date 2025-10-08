# Project Setup & Usage

## Running the Backend (ASP.NET Core)

1. Open a terminal in `Backend/Properties`.
2. Restore dependencies:
   ```powershell
   dotnet restore
   ```
3. Run the backend:
   ```powershell
   dotnet run
   ```
4. The API will be available at `http://localhost:5000` or the port configured in `appsettings.json`.

## Running the Frontend (Next.js)

1. Open a terminal in `Frontend/properties`.
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Run the development server:
   ```powershell
   npm run dev
   ```
4. The app will be available at `http://localhost:3000`.

## Loading the Database Backup (MongoDB)

You have backup files in JSON format:
- `DB.Owners.json`
- `DB.Properties.json`
- `DB.PropertyImages.json`
- `DB.PropertyTraces.json`

To import these into your MongoDB database:

1. Open MongoDB Compass and connect to your database.
2. For each collection:
   - Select the target database and collection (or create it if it doesn't exist).
   - Click on "Add Data" > "Import JSON".
   - Select the corresponding `.json` file and import.

Alternatively, using the terminal and `mongoimport`:

```powershell
mongoimport --uri "mongodb://localhost:27017/your_db_name" --collection Owners --file DB.Owners.json --jsonArray
mongoimport --uri "mongodb://localhost:27017/your_db_name" --collection Properties --file DB.Properties.json --jsonArray
mongoimport --uri "mongodb://localhost:27017/your_db_name" --collection PropertyImages --file DB.PropertyImages.json --jsonArray
mongoimport --uri "mongodb://localhost:27017/your_db_name" --collection PropertyTraces --file DB.PropertyTraces.json --jsonArray
```

Replace `your_db_name` with the name of your database.

---

If you have any issues, check your connection string in `Backend/Properties/appsettings.json` and ensure MongoDB is running.

## Important: Database Connection Configuration

Before running the backend, make sure the MongoDB connection string in `Backend/Properties/appsettings.json` is correctly set:

```
"Mongo": {
   "ConnectionString": "mongodb://localhost:27017",
   "Database": "your_db_name"
}
```

Replace `your_db_name` with the name of your database. Adjust the connection string if your MongoDB server is running on a different host or port.