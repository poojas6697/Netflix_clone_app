import React from 'react'
import "./Footer.css";
import youtube_icon from '../../assets/youtube_icon.png';
import twitter_icon from '../../assets/twitter_icon.png';
import facebook_icon from '../../assets/facebook_icon.png';
import instagram_icon from '../../assets/instagram_icon.png';

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <img src={youtube_icon} alt='You tube' />
        <img src={twitter_icon} alt='Twitter' />
        <img src={facebook_icon} alt='Facebook' />
        <img src={instagram_icon} alt='Instagram' />
      </div>
      <ul>
        <li>Audio Description</li>
        <li>FAQ</li>
        <li>Investor Relations</li>
        <li>Privacy</li>
        <li>Speed Test</li>
        <li>Help Centre</li>
        <li>Jobs</li>
        <li>Cookie Preferences</li>
        <li>Legal Notices</li>
        <li>Account</li>
        <li>Ways to Watch</li>
      </ul>
      <p className='copyright-text'>This page is protected by Google reCAPTCHA to ensure you're not a bot. Learn more.</p>
    </div>
  )
}

export default Footer
