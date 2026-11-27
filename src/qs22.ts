// 22. Notification methods
class Notification {
    public send(): void {}
}

class EmailNotification extends Notification {
    public send(): void {
        console.log("Email sent")
    }
}

class SMSNotification extends Notification {
    public send(): void {
        console.log("SMS sent")
    }
}

new EmailNotification().send()
new SMSNotification().send()
