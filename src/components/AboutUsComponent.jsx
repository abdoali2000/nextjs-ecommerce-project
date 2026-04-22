import React from "react";
import Image from "next/image";

const AboutUsComponent = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="row align-items-center">

          {/* Text Section */}
          <div className="col-md-6">
            <h2 className="mb-3">About Us</h2>
            <p className="text-muted">
              Welcome to our store! We are passionate about delivering high-quality
              products at the best prices. Our goal is to make online shopping easy,
              fast, and reliable for everyone.
            </p>

            <p className="text-muted">
              Since our launch, we’ve been committed to customer satisfaction,
              offering secure payments, fast delivery, and 24/7 support.
            </p>

            <button className="btn btn-primary mt-2">
              Learn More
            </button>
          </div>

          {/* Image Section */}
          <div className="col-md-6 text-center mt-4 mt-md-0">
            <Image
             width={50} 

  height={80}
              src="/about-us.jpg"
              alt="About us"
              className="img-fluid rounded shadow"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUsComponent;