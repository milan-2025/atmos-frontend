import React from "react";
import "./registration.css";
import { TextField, Button, MenuItem } from "@mui/material";
import registrationImage from "../assets/registration_image.jpg";

// MUI ICONS
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

export default function Registration() {
    return (
        <div className="page">

            <div className="content">

                {/* LEFT SECTION */}
                <div className="left_section">

                    <h1 className="title">Create Your Workspace</h1>

                    <p className="subtitle">
                        Start building a happier, more connected remote team today.
                    </p>

                    {/* INPUTS */}
                    <div className="input_group">
                        <label className="label">Company Name</label>
                        <TextField fullWidth placeholder="Enter your company's name" />
                    </div>

                    <div className="input_group">
                        <label className="label">Your Full Name</label>
                        <TextField fullWidth placeholder="e.g. Jane Doe" />
                    </div>

                    <div className="input_group">
                        <label className="label">Your Email</label>
                        <TextField fullWidth placeholder="name@company.com" />
                    </div>

                    <div className="input_group">
                        <label className="label">Password</label>
                        <TextField fullWidth type="password" placeholder="Create a strong password" />
                    </div>

                    <div className="input_group">
                        <label className="label">Confirm Password</label>
                        <TextField fullWidth type="password" placeholder="Repeat your password" />
                    </div>

                    <div className="input_group">
                        <label className="label">Location</label>
                        <TextField select fullWidth>
                            <MenuItem value="US">United States</MenuItem>
                            <MenuItem value="IN">India</MenuItem>
                        </TextField>
                    </div>

                    <Button fullWidth variant="contained" className="btn">
                        Create Free Account
                    </Button>

                    <p className="small_text">
                        By creating an account, you agree to our
                        <span className="link"> Terms of Service.</span>
                    </p>

                    <p className="login">
                        Already have an account? <span className="link">Log In</span>
                    </p>
                </div>

                {/* RIGHT SECTION */}
                <div className="right_session">
                    <img src={registrationImage} alt="" className="team_image" />

                    <h2 className="right_title">Unlock Your Team's Potential.</h2>

                    <p className="right_desc">
                        Atmos helps you build a thriving remote culture with
                        tools designed for connection and transparency.
                    </p>

                    {/* BULLET 1 */}
                    <div className="bullet_item">
                        <div className="icon_circle_svg">
                            <FavoriteBorderIcon className="icon_mui" />
                        </div>
                        <div>
                            <p className="bullet_title">Real-time team pulse checks</p>
                            <p className="bullet_text">
                                Stay in tune with your team’s morale and well-being.
                            </p>
                        </div>
                    </div>

                    {/* BULLET 2 */}
                    <div className="bullet_item">
                        <div className="icon_circle_svg">
                            <ChatBubbleOutlineIcon className="icon_mui" />
                        </div>
                        <div>
                            <p className="bullet_title">Anonymous Q&A for open communication</p>
                            <p className="bullet_text">
                                Foster a culture of trust with safe spaces for honest feedback.
                            </p>
                        </div>
                    </div>

                    {/* BULLET 3 */}
                    <div className="bullet_item">
                        <div className="icon_circle_svg">
                            <EmojiEventsIcon className="icon_mui" />
                        </div>
                        <div>
                            <p className="bullet_title">Celebrate wins with a Kudos feed</p>
                            <p className="bullet_text">
                                Boost motivation by recognizing achievements together.
                            </p>
                        </div>
                    </div>

                </div>

            </div>

        </div>
    );
}
