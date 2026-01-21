# Serenity Funeral Home - Business Information

## Owner Details

| Field | Value |
|-------|-------|
| **Owner Name** | Hassan Mehdi |
| **Phone Number** | 03162376273 |
| **Email Address** | syedhasan.s3234@gmail.com |
| **Easypaisa Account** | 03162376273 |
| **Business Name** | Serenity Funeral Home |
| **Location** | Pakistan |

---

## Service Pricing (Pakistani Rupees - PKR)

### Core Services

| Service | Price | Currency |
|---------|-------|----------|
| Full Funeral Service | 300,000 | PKR |
| Direct Cremation | 20,000 | PKR |
| Shroud (Kafan) | 2,500 | PKR |
| Grave Preparation (Scrap) | 10,000 | PKR |
| Daily Watering Service | 1,500 | PKR (per month) |
| Transportation Service | 8,000 | PKR |

### Service Descriptions

#### 1. Full Funeral Service - PKR 300,000
**Complete funeral arrangements with all traditional services included**

Includes:
- Ritual preparation and washing
- Complete viewing and visitation facilities
- Full funeral ceremony
- Graveside service
- Professional pallbearers
- Documentation and permits

#### 2. Direct Cremation - PKR 20,000
**Simple and economical cremation service**

Includes:
- Cremation service
- Temporary container
- Ashes return in container
- Documentation and permits
- Professional handling

#### 3. Shroud (Kafan) - PKR 2,500
**Traditional Islamic shroud for funeral preparations**

Includes:
- Premium quality fabric
- Properly cut and prepared
- Meets Islamic standards
- Professional preparation

#### 4. Grave Preparation (Scrap) - PKR 10,000
**Professional grave preparation and setup**

Includes:
- Professional grave digging
- Proper alignment
- Ground preparation
- Setup and arrangement

#### 5. Daily Watering Service - PKR 1,500/month
**Monthly grave watering and maintenance service**

Includes:
- Monthly watering
- Grave maintenance
- Respectful care
- Professional service
- Year-round availability

#### 6. Transportation Service - PKR 8,000
**Professional transportation of the deceased**

Includes:
- Professional vehicle
- Respectful handling
- Timely delivery
- Professional drivers
- Documentation support

---

## Contact Methods

### Primary Contact
- **Phone**: 03162376273 (24/7 Available)
- **Email**: syedhasan.s3234@gmail.com
- **Payment Method**: Easypaisa (03162376273)

### Display Locations

This information is displayed in multiple locations throughout the website:

1. **Footer** (visible on all pages)
   - Phone link: `tel:03162376273`
   - Email link: `mailto:syedhasan.s3234@gmail.com`

2. **Contact Page** (`/contact`)
   - Phone card with clickable link
   - Email card with clickable link
   - Owner information with Easypaisa number

3. **Contact Form** (`/contact`)
   - References Hassan Mehdi's contact information
   - Users can submit inquiries

4. **Business Data** (`/lib/services-data.ts`)
   - Centralized constant for all business info
   - Used throughout the website

---

## Hours of Operation

- **Monday - Friday**: 9:00 AM - 5:00 PM
- **Saturday**: 10:00 AM - 3:00 PM
- **Sunday**: By Appointment
- **Emergency Service**: 24/7 Available

---

## Website Integration

### Service Data Location
All services and pricing are defined in `/lib/services-data.ts`:

\`\`\`typescript
export const SERVICES: Service[] = [
  {
    id: 1,
    name: 'Full Funeral Service',
    price: 300000,
    description: '...',
    details: '...',
    features: [...]
  },
  // ... more services
];

export const BUSINESS_INFO = {
  name: 'Serenity Funeral Home',
  ownerName: 'Hassan Mehdi',
  phone: '03162376273',
  easypaisa: '03162376273',
  email: 'syedhasan.s3234@gmail.com',
  hours: {...}
};
\`\`\`

### Components Using This Data
- `/components/services-catalog.tsx` - Displays all services
- `/components/footer.tsx` - Shows contact information
- `/app/contact/page.tsx` - Contact page details
- `/app/checkout/page.tsx` - Checkout form

---

## Payment Information

**Note**: This is currently a demonstration/academic project. 

For actual payment processing, the following would need to be implemented:
1. Easypaisa payment gateway integration
2. Secure payment processing
3. Transaction confirmation
4. Invoice generation

For now, the website collects order information and shows confirmation messages.

---

## How Information is Used

### Service Pricing
- Displayed in service catalog grid
- Shown in detail modals
- Included in cart with subtotals
- Displayed on checkout page in order summary
- All prices are in Pakistani Rupees (PKR)

### Contact Information
- Used in footer links (across all pages)
- Displayed on contact page
- Can be clicked for direct contact (tel:, mailto:)
- Referenced in form confirmations
- Used for follow-up communications

### Business Hours
- Displayed on contact page
- Shows availability for customer inquiries
- Emergency 24/7 service noted

---

## Quality Assurance

All business information has been:
- ✅ Correctly entered in the system
- ✅ Displayed in all appropriate locations
- ✅ Made clickable and functional (tel:, mailto:)
- ✅ Integrated with service data
- ✅ Verified across all pages
- ✅ Implemented in checkout process

---

## Contact Cards on Website

### Footer Contact
\`\`\`
Phone: 03162376273
Email: syedhasan.s3234@gmail.com
Available 24/7
\`\`\`

### Contact Page - Phone Card
\`\`\`
📱 Phone
03162376273
24/7 Available
\`\`\`

### Contact Page - Email Card
\`\`\`
📧 Email
syedhasan.s3234@gmail.com
Response within 2 hours
\`\`\`

### Contact Page - Owner Card
\`\`\`
👤 Owner
Hassan Mehdi
Easypaisa: 03162376273
\`\`\`

---

**Last Updated**: January 2026
**Website Name**: Serenity Funeral Home
**Owner**: Hassan Mehdi
**Status**: Fully Implemented and Functional
