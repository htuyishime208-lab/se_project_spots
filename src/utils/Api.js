class Api {
  constructor({ baseUrl, headers }) {
    this._baseUrl = baseUrl;
    this._headers = headers;
    
  }
  getAppInfo(){
    return Promise.all([this.getInitialCards()]);
  }

  getInitialCards(){
    return fetch(`${this._baseUrl}/cards`,{
        headers: this._headers,
    }).then ((res) =>{
      
      if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  });
}
 
  editUserInfo({ name, about }) {
    return fetch(`${this._baseUrl}/users/me`, {
      method: "PATCH",
      headers: this._headers,
      body: JSON.stringify({
        name,
        about,
      }),
    }).then ((res) =>{
      
      if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  });
}

  getCard({Name, link}) {
    return fetch(`${this._baseUrl}/cards`, {
      method: "GET",
      headers: this._headers,
      body: JSON.stringify({
        Name,
        link,
      }),
    }).then ((res) =>{
      
      if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  });
}

  postCard({Name, link}) {
    return fetch(`${this._baseUrl}/cards`, {
      method: "POST",
      headers: this._headers,
      body: JSON.stringify({
        Name,
        link,
      }),
    }).then ((res) =>{
      
      if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  });
}

  deleteCard({id}) {
    return fetch(`${this._baseUrl}/cards/${id}`, {
      method: "DELETE",
      headers: this._headers,

    }).then ((res) =>{
      
      if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  });
}

 changeLikeStatus({id, isLiked}) {
    return fetch(`${this._baseUrl}/cards/${id}/Likes`, {
      method: isLiked ? "DELETE" : "PUT",
      headers: this._headers,

    }).then ((res) =>{
      
      if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  });
}


 editavatarInfo({ avatar }) {
    return fetch(`${this._baseUrl}/users/me/avatar`, {
      method: "PATCH",
      headers: this._headers,
      body: JSON.stringify({
        avatar
      }),
    }).then ((res) =>{
      
      if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  });
}



  // PUT request to add a like
  addLike(cardId) {
    return fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
      method: "PUT",
      headers: this._headers,
    }).then ((res) =>{
      
      if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  });
}


  // DELETE request to remove a like
  removeLike(cardId) {
    console.log(cardId)
    return fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
      method: "DELETE",
      headers: this._headers,
    }).then ((res) =>{
      
      if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  });
}


  // DELETE request to delete a card (from your example)
  /*deleteCard({ id }) {
    return fetch(`${this._baseUrl}/cards/${id}`, {
      method: "DELETE",
      headers: this._headers,
    }).then(this._handleResponse);
  }

  // Common response handler
  _handleResponse(res) {
    if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  }*/
}






module.exports = {Api}
