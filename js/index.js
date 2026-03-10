const productsRow = document.getElementById('productsRow');
const buttonSearch = document.querySelector('.button-search');
const searchInput = document.getElementById('searchInput');
const previousButton = document.getElementById('previous');
const nextButton = document.getElementById('next');
let details = document.querySelector('.details');
let count=0;
let numberOfProducts=0;
 fetch(`https://dummyjson.com/products`)
    .then(res => res.json())
    .then(data => {
        numberOfProducts=data.total;
});
 function display(data) {
    
        let content = "";
        data.products.forEach(item => {
            content += `
            <div class="col">
                <div class="card h-100 p-2 shadow-sm border-1">
                    <div class="text-center p-3">
                        <img src="${item.thumbnail}" class="card-img-top" style="height:150px;object-fit:contain;">
                    </div>
                    <div class="card-body d-flex flex-column px-2 text-start">
                        <h6 class="fw-bold mb-2">${item.title}</h6>
                        <p class="text-muted small">$${item.price}</p>

                        <button class="btn btn-outline-dark btn-sm w-50 mt-auto"
                            onclick="showItem(${item.id})">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
            `;
        });

        productsRow.innerHTML = content;
    ;
 }

previousButton.addEventListener("click",()=>{
    if(count>0){
        count-=10;
        fetch(`https://dummyjson.com/products?limit=10&skip=${count}`)
    .then(res => res.json())
    .then(data => { 
        display(data);

    });
        
     }
})
nextButton.addEventListener("click",()=>{
    
        if(count<numberOfProducts-10){
            count+=10;
        }
    
    fetch(`https://dummyjson.com/products?limit=10&skip=${count}`)
    .then(res => res.json())
    .then(data => {
        display(data);
    });
})


fetch(`https://dummyjson.com/products?limit=10`)
    .then(res => res.json())
    .then(data => {
        display(data);

    });

buttonSearch.addEventListener("click", () => {
    let content = "";
  fetch(`https://dummyjson.com/products/search?q=${searchInput.value}&limit=10`)
        .then(res => res.json())
        .then(data => {
           display(data)});
});


function showItem(id) {
    fetch(`https://dummyjson.com/products/${id}`)
        .then(res => res.json())
        .then(data => {
            
            details.innerHTML = `
            <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
              <div class="modal-dialog">
                <div class="modal-content">
                  <div class="modal-header">
                    <h1 class="modal-title fs-5" id="exampleModalLabel">${data.title}</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                  </div>
                  <div class="modal-body">
                    <img src="${data.thumbnail}" class="img-fluid rounded-start mb-3" style="height:200px;object-fit:contain;">
                    <h3>⭐ ${data.rating}</h3>
                    <p>Price: $${data.price}</p>
                    <p>${data.description}</p>
                  </div>
                </div>
              </div>
            </div>`;
            
        
            var modal = new bootstrap.Modal(document.getElementById('exampleModal'));
            modal.show();
        })
}