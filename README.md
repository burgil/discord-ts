Based on the information provided, here is a summary of what the **Unconnected Bot** currently does and what features users have requested.

### **What the Bot Currently Does**
The primary purpose of Unconnected Bot is to prevent "ghosting" and hidden activity by monitoring user status (Online/Offline/Invisible).

* **Status Enforcement:**
    * **Deletes messages** sent by users who are in offline or invisible status.
    * **Blocks/Kicks offline members** from joining or speaking in voice channels.
* **Anti-Ghosting (Voice Channels):**
    * Automatically kicks members who join a voice channel while **self-muted**.
    * Allows admins to set a **custom timer** (in seconds) that gives muted users a grace period before they are kicked.
* **Exemptions & Bypasses:**
    * **Bypass Roles:** Admins can designate specific roles (like `AllowUnconnected`) that are immune to all bot restrictions.
* **Management & Logs:**
    * **Logging:** Records bot actions in a dedicated text channel so admins can track who was kicked or censored.
    * **Server Overview:** A `/settings` command to quickly view all active settings, timers, and bypass lists.
    * **Admin Security:** Only users with Administrator permissions can modify the bot's settings.

---

### **What Users Want (Requested Features)**
Based on the reviews and feedback sections, users are looking for more advanced "inactivity" management:

* **Long-term Inactivity Kicks:** Users have requested the ability to automatically kick members who haven't been online for a specific period (e.g., **60 to 90 days**).
* **Role-Based Inactivity Kicks:** A request to target specific roles for removal if those members have been inactive for **2 days or more**.
