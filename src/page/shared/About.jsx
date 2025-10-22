import React from "react";
import { FaHandshake, FaLeaf, FaHeart, FaUsers } from "react-icons/fa";

const AboutUs = () => {
  return (
    <section className="bg-base-100 py-16 px-6 lg:px-20 text-center lg:text-left">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-primary mb-6 text-center">
          About <span className="text-secondary">Food Sharing</span>
        </h2>
        <p className="text-gray-600 mb-12 text-lg leading-relaxed text-center">
          <strong>Food Sharing</strong> is a community-driven platform designed to reduce food waste and help those in need.  
          We connect generous donors with people and organizations who need food — ensuring no meal goes to waste.
        </p>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Mission */}
          <div className="card bg-base-200 shadow-md p-6 hover:shadow-lg transition duration-300">
            <FaHandshake className="text-4xl text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
            <p className="text-gray-600">
              To build a bridge between food donors and receivers, promoting kindness, sustainability, and community care.
            </p>
          </div>

          {/* Vision */}
          <div className="card bg-base-200 shadow-md p-6 hover:shadow-lg transition duration-300">
            <FaLeaf className="text-4xl text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
            <p className="text-gray-600">
              A world where no food is wasted and every person has access to a healthy meal, every single day.
            </p>
          </div>

          {/* Values */}
          <div className="card bg-base-200 shadow-md p-6 hover:shadow-lg transition duration-300">
            <FaHeart className="text-4xl text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Our Values</h3>
            <p className="text-gray-600">
              Compassion, sustainability, and collaboration guide every action we take in building a better world.
            </p>
          </div>

          {/* Community */}
          <div className="card bg-base-200 shadow-md p-6 hover:shadow-lg transition duration-300">
            <FaUsers className="text-4xl text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Our Community</h3>
            <p className="text-gray-600">
              From individuals to restaurants — everyone can take part in sharing and spreading happiness through food.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold mb-4">Join the Movement!</h3>
          <p className="text-gray-600 mb-6">
            Together, we can make a difference — one shared meal at a time.
          </p>
          <a href="/available-food" className="btn btn-primary">
            Explore Available Food
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
