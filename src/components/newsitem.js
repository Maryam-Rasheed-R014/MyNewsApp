import React from "react";


const Newsitem =(props)=> {
 
    const { title, imgUrl, newsUrl, author, date, description, source } =
      props;

    const fallbackImage =
      "https://cdn.prod.dailykos.com/images/1384165/story_image/AP25002793108936.jpg?1735914186";

    return (
      <div className="">
        <div
          className="card d-flex align-self-stretch"
          style={{
            height: "33rem",

            width: "cover",
            boxShadow:"2px 2px 8px gray"
          }}
        >
          <img
            src={imgUrl || fallbackImage}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = fallbackImage;
            }}
            className="card-img-top h-50"
            alt="news"
          />
          <div className="card-body">
            <h5 className="card-title">
              {title ? title.slice(0, 45) : "No Title"}...
              <span
                style={{ backgroundColor: "red" }}
                class="text-light badge badge-secondary" title={source}
              >
                {source.slice(0,9)}
              </span>
            </h5>
            <p>
              {" "}
              {description
                ? description.slice(0, 70)
                : "No description available"}
              ...{" "}
               <span style={{ fontWeight: "600" }}><br/>Author</span>:
              {author ? author.slice(0,25) : "Unknown"} <br />
              <span style={{ fontWeight: "600" }}>Date</span>:
              {new Date(date).toGMTString()}
            </p>

            <p className="text-muted">
             
            </p>
            <a
              href={newsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-dark my-2"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    );
  
}
export default Newsitem;