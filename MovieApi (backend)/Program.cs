using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Driver;


var builder = WebApplication.CreateBuilder(args);

var client=new MongoClient("mongodb://localhost:27017");
var database=client.GetDatabase("MovieDb");
var collection=database.GetCollection<Movie>("Movies");

builder.Services.AddCors(options => {
	options.AddDefaultPolicy(policy =>
	                policy.AllowAnyOrigin()
					      .AllowAnyHeader()
						  .AllowAnyMethod());
});

var app = builder.Build();

app.UseCors();


var existing= await collection.Find(_=>true).ToListAsync();

if(!existing.Any())
{
	await collection.InsertManyAsync(new[] {
		new Movie {Title="Inception", Rating=5, ImageUrl = "https://image.tmdb.org/t/p/w200/8IB2e4r4oVhHnANbnm7O3Tj6tF8.jpg",
        Description = "A thief who steals secrets through dream-sharing technology."},
		new Movie {Title="Interstellar", Rating=4,  ImageUrl = "https://image.tmdb.org/t/p/w200/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
        Description = "A journey beyond the stars to save humanity."},
		new Movie {Title="Oppenheimer", Rating=5,  ImageUrl = "https://image.tmdb.org/t/p/w500/hVjBtHwRQfJXzFvL4uKcMzE6aQx.jpg",
        Description = "The Physicist who had a large hand in developing the atomic bomb in World War II."}
	});
}
	      

app.MapGet("/movies", async (string? search, string? sort) => {
	var filter=Builders<Movie>.Filter.Empty;

	if (!string.IsNullOrEmpty(search)) {

	filter=Builders<Movie>.Filter.Regex(
		m=>m.Title, new MongoDB.Bson.BsonRegularExpression(search, "i")
	
	);
	
	}

	return await collection.Find(filter).ToListAsync();

});

app.MapPost("/movies", async (Movie movie) => {
	await collection.InsertOneAsync(movie);
	return Results.Ok(movie);
});

app.MapPut("/movies/{id}", async (string id, int rating) => {
	var update=Builders<Movie>.Update.Set(m => m.Rating, rating);
	await collection.UpdateOneAsync(m => m.Id == id,update);

	return Results.Ok();
});

app.MapDelete("/movies/{id}", async(string id) => {
	var result= await collection.DeleteOneAsync(m => m.Id == id);

	if (result.DeletedCount==0)
	    return Results.NotFound();

	return Results.Ok();

});

app.Run();

public class Movie {
	[BsonId]
	[BsonRepresentation(BsonType.ObjectId)]
	public string? Id {get; set;}

	public string Title {get; set;} = "";

	public int Rating {get; set;}

	public string ImageUrl {get; set;} = "";

	public string Description {get; set;} = "";
}
