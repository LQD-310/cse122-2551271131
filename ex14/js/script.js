(function () {
  "use strict";

  const wonders = [
    {
      id: 1,
      name: "Vịnh Hạ Long",
      description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
      image: "images/1-vinh-ha-long.jpg",
      width: 232,
      height: 121,
      alt: "Toàn cảnh Vịnh Hạ Long với các đảo đá vôi tại Quảng Ninh",
    },
    {
      id: 2,
      name: "Hang Sơn Đoòng",
      description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
      image: "images/2-son-doong.jpg",
      width: 232,
      height: 121,
      alt: "Không gian hùng vĩ bên trong Hang Sơn Đoòng ở Quảng Bình",
    },
    {
      id: 3,
      name: "Thác Bản Giốc",
      description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
      image: "images/3-thac-ban-gioc.jpg",
      width: 232,
      height: 121,
      alt: "Thác Bản Giốc hùng vĩ tại Cao Bằng",
    },
    {
      id: 4,
      name: "Fansipan",
      description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
      image: "images/4-fansipan.jpg",
      width: 230,
      height: 120,
      alt: "Đỉnh núi Fansipan trong biển mây tại Lào Cai",
    },
    {
      id: 5,
      name: "Đồng bằng sông Cửu Long",
      description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
      image: "images/5-mekong.jpg",
      width: 230,
      height: 120,
      alt: "Cảnh sông nước miệt vườn Đồng bằng sông Cửu Long",
    },
    {
      id: 6,
      name: "Động Phong Nha",
      description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
      image: "images/6-phong-nha.jpg",
      width: 230,
      height: 120,
      alt: "Hệ thống thạch nhũ kỳ vĩ trong Động Phong Nha",
    },
  ];

  const gridEl = document.getElementById("wonders-grid");

  function createWonderCard(wonder) {
    const article = document.createElement("article");
    article.className = "wonder-card";

    const img = document.createElement("img");
    img.className = "wonder-image";
    img.src = wonder.image;
    img.width = wonder.width;
    img.height = wonder.height;
    img.decoding = "async";
    img.alt = wonder.alt;

    const body = document.createElement("div");
    body.className = "wonder-body";

    const title = document.createElement("h2");
    title.className = "wonder-title";
    title.textContent = `${wonder.id}. ${wonder.name}`;

    const description = document.createElement("p");
    description.className = "wonder-description";
    description.textContent = wonder.description;

    body.appendChild(title);
    body.appendChild(description);
    article.appendChild(img);
    article.appendChild(body);

    return article;
  }

  function renderWonders() {
    const fragment = document.createDocumentFragment();
    wonders.forEach(function (wonder) {
      fragment.appendChild(createWonderCard(wonder));
    });
    gridEl.appendChild(fragment);
  }

  renderWonders();
})();
