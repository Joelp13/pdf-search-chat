from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def search_paragraphs(paragraphs:list[str],query:str,top_k=5):
    vectorizer=TfidfVectorizer(stop_words="english")
    vectors=vectorizer.fit_transform(paragraphs+[query])

    scores=cosine_similarity(vectors[-1],vectors[:-1])[0]
    ranked=sorted(
        zip(paragraphs,scores),
        key=lambda x:x[1],
        reverse=True
    )
    return [
        {"text":para,"score":round(score,3)}
        for para,score in ranked[:top_k]
        if score>0
    ]