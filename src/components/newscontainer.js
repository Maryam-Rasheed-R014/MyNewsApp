import React, {useEffect , useState} from "react";
import Newsitem from "./newsitem";
import Spinner from "./spinner";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";



const Newscontainer=(props)=> {
const [articles , setArticles]=useState([]);
   const [page , setPage]=useState(1);
 const [loading , setLoading]=useState(true);
const[totalResults , setTotalResults]=useState(0);
    //    document.title = `NewsApp-${
    //    props.category.charAt(0).toUpperCase() +  props.category.slice(1)
    // } Updates`;
 
const updateData = async () => {
     props.setProgress(10);
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${ props.category}&apiKey=c3d05ae591fe4747bb1cd692d82f4b18&page=1&pageSize=${ props.pagesize}`;
    setLoading(true)
    let data = await fetch(url);
      props.setProgress(30);
    let parsedData = await data.json();
      props.setProgress(70);
   
    setLoading(false)
    setArticles(parsedData.articles)
    setTotalResults( parsedData.totalResults)
    props.setProgress(100);
  };
  useEffect(()=>{
     updateData();
  }, [])
 
const  fetchMoreData = async () => {
   setPage(page+1)
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${ props.category}&apiKey=c3d05ae591fe4747bb1cd692d82f4b18&page={page+1}&pageSize=${ props.pagesize}`;
   
    let data = await fetch(url);
    let parsedData = await data.json();
    setLoading(false)
  
     setArticles(articles.concat(parsedData.articles));
    
      setTotalResults(parsedData.totalResults)
   
  };


    return (
     <>
        <h2 className="text-center my-4 pt-5" >
          NewsApp &rarr;{" "}
          { props.category.charAt(0).toUpperCase() +
             props.category.slice(1)}{" "}
          Updates
        </h2>
    {loading && <Spinner/>}
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length !== totalResults}
          loader={<Spinner />}
         
        >
          <div className="container">
          <div className="row gx-3 gy-4">
            {" "}
         
            {Array.isArray(articles) &&
              articles.map((element) => (
                <div className="col-lg-4 col-md-6" key={element.url}>
                  <Newsitem
                    title={element.title || "No Title"}
                    imgUrl={element.urlToImage}
                    newsUrl={element.url}
                    description={element.description}
                    date={element.publishedAt}
                    author={element.author}
                    source={element.source?.name}
                  />
                </div>
              ))}
          </div></div>
        </InfiniteScroll>

        <div className="container d-flex justify-content-between my-4"></div>
    </>
    );
  
  }
Newscontainer.defaultProps = {
    pagesize: 10,
    country: "in",
    category: "general",
  };
Newscontainer.propTypes = {
    pagesize: PropTypes.number,
    country: PropTypes.string,
    category: PropTypes.string,
  };
  export default Newscontainer;