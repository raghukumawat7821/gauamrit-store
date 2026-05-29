/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from './types';

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Pure A2 Bilona Ghee 500ml',
    price: 449,
    originalPrice: 599,
    size: '500ml',
    tag: 'Glass Jar',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgxGIUAgou2eZjqp15zIhEha41jq48HLMVNXONjEx9xsnXdOsZlyGBRzIsbahxzv5gwQ3f9I5e_3IEh8tND5lsBHIl5OszthSCM4id4hDkZFAzGM9LLPRXznUuGh4vj9Uha7lSXYv3Pgi0g8dcxlX91HPG74DRRYnC9qumslKinJUVO25SUOVlmP65jwumhfWzBaW-u9taYsXMD37ZVpkJVmjCQNzSkG9anoj8ChvW3pPfRRHIG1Y4KLayYNKYfs2vRlEWUwTOkng',
    description: 'Traditional Bilona ghee, handcrafted for your family\'s health and vitality. Pure Gir cow A2 milk slow-cooked over firewood instruction.',
    benefits: ['Rich in Butyric Acid', 'High Smoke Point', 'Immunity Booster', 'Easy to Digest'],
    rating: 4.8,
    reviewsCount: 84
  },
  {
    id: 'p2',
    name: 'Pure A2 Bilona Ghee 1L Glass Jar',
    price: 799,
    originalPrice: 999,
    size: '1L',
    tag: 'Glass Jar',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5ZWg6P3mOtlELOneCCh3CvmmQCUPowRH03KXJs4WASVvs30U9aUYc7HBPis_Ra0Jjg1nyvdEazA9LA-F5uFX8SaD-MGoqiI7p6yJvSSHMbxDf4T8TzOgLJxn6EZHl1Rn5JwMEW5sbGbicT7jGZAjqg5S25FGJfAy47SBKxPVovZQMTi6u0WbfivisC1YCSzegWUUUBVDT1Wg79aezXNXbCF4iloBc2ichS5WL3Em4ZPD5_zwm3jfRqZv50WmYfR7-oB6-9MxWKOw',
    description: 'Hand-churned using the traditional Bilona method from the A2 milk of grass-fed Desi cows. Experience the authentic taste and grainy texture of pure Vedic ghee.',
    benefits: ['Rich in Butyric Acid', 'High Smoke Point', 'Immunity Booster', 'Easy to Digest'],
    rating: 4.9,
    reviewsCount: 120,
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB5ZWg6P3mOtlELOneCCh3CvmmQCUPowRH03KXJs4WASVvs30U9aUYc7HBPis_Ra0Jjg1nyvdEazA9LA-F5uFX8SaD-MGoqiI7p6yJvSSHMbxDf4T8TzOgLJxn6EZHl1Rn5JwMEW5sbGbicT7jGZAjqg5S25FGJfAy47SBKxPVovZQMTi6u0WbfivisC1YCSzegWUUUBVDT1Wg79aezXNXbCF4iloBc2ichS5WL3Em4ZPD5_zwm3jfRqZv50WmYfR7-oB6-9MxWKOw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDVeiGEEFvepo23TknCgruRDt6CBn1ZhGwjf_QHSX6NBeJd8m_Do_Vqvb1RecRDVxLItRO37Rd8mq_PBG6Ed_KNB47pCPpHt9jOESSVbGhlR-nusYUCCQYA3VMuV0P9GG6ukQCQcy3axWZaFSxkorQOXZ51mSnj6SqNTZsW6UG4s3qUtg4uDhgupCDshSEj-WZLIsfgo_W3WuFdrfG7jmCz038igdglWl_Jyrpn2Y318NJa-8brhJuvZrNk8Boigg0FVGex18eNV54',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA2MDYpJyj3-fsgYsWTiqiIZoZpLg-ZKIXAclWLSISLxeJR0dRV9GgT_Ki8r5AtTohyncQ93ksairfOTz0wnGd5bQVWzYWrKSaBxeifhRuWXGmBsoxmOCcU9-JzpPe8nHLfdLM1rYm73BzEGLvYmcqUEzEMCDsAozEP_z7EDY31dnNvhxqkx1kr8iu_hkVITOzaqbkuZJsrStZ-ABBKt4R-rXQTUN7n3FIz4bFxX8RQ7U4b1vae5LEZOAtxXtIxUuqDEP7Bq3RZ820',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC-eSk_6DXF3g5r0N82ZLW5ONi_gT2veHi7WxMMSdoGVkqL05HqMXUJ0LrQ8t2h2f-34wDxfP8sh-Qvw01VOaBdjdvBl6yHaHAhy3Nf6tchw8EE3MNEkerdlSx7ckcAAvxln_KhG9yDPJ3FAjisjKSEg9npDnCbd0VfN1BN7oBIGb1Nl5UlwEJ33frDInTwekMymC1dKTdEQJeMpGCRcVEnpCD3u5hKpTxM-EoX6TB98xZ2nTX-OAAf6PCLzUT7dn4wsD_ViWqbnBk',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBXkxv1AzBxdLJeJCtPtgEHboqE5xSmtRx5VCkzeJ8Htzm8UuEPMcwxSO6DhOOIwgErdTBmRLoCyjKU2MrNa64ZTDddRlgd2WyZCpSbF75ilwbdgwPb8o5w8KNNTHQw-GGM_Aoy1riOp3cLw68on9KPcL6wVgBcPBH9F2Qwhl7QE5ojjvNCR1fNEzill1Xr0pPYoVHmqfbCUjkGn3TOiQ68oQX6EVdEhmkI7CjuVK4qA_QLGSugWmcAw--j60soikwiNUBiiOm8EAk'
    ]
  },
  {
    id: 'p3',
    name: 'Pure A2 Bilona Ghee 2L',
    price: 1499,
    originalPrice: 1799,
    size: '2L',
    tag: 'Premium Tin',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcin0Y1WAYFgDLv0VsHBYQgNyRo4MHH6GeVhWo_vkTnpJ6O8QUdWAM7AcS_zBxtaWwjOshOuV1-mhWOtBrCL-YpU5fVWJnNm2boyNQcZlNNtwgzVcvhPxYvW1kLqoo-UN2BGAKq0gVFrtDBevRpxsViC9Y4qcXdvD1bx8dMkHuxaYwK5TM-4nwAEiJxfl5OTs5od7kttPTPLgehEycQiTGgnRVqTTQjMZN7n44XnIuByTQOP9D6mO0P-9jO7cEIhPLSTN-PRtcb3Y',
    description: 'A vintage-inspired premium tin canister with gold-embossed patterns and the GauAmrit branding. Sized for regular family health and longevity needs.',
    benefits: ['Rich in Butyric Acid', 'High Smoke Point', 'Immunity Booster', 'Easy to Digest'],
    rating: 4.9,
    reviewsCount: 96
  },
  {
    id: 'p4',
    name: 'Family Pack (2×500ml)',
    price: 849,
    originalPrice: 1099,
    size: '1L',
    tag: 'Bundle',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOzp_-mXL4GGLYttZtMiHRFLpwme4ioJFZr4q_yNRSeJrLzWLamieYov0vkY8ipJWCGFZ9Tu4UCGRzSvaBzwmP-szXV2N8QEQ1ijFfJB_kZ3GKlELT8iMUOYMN21Z1HGHgf0tru_YJAUH3O7XBmF16-RQdjVtPz0QG6KxFGZ7DKszuLXQWgSYc4-6IdocYClEwRjACGV2T6d3XjH_jq50Kxi3V_uPICj3tXEVGveZsdIATlEqsGnAETWwCYuKepRlt2eNkzrdXb7I',
    description: 'A curated pair of 500ml glass jars of golden ghee, presented side-by-side in an elegant, minimalist kraft paper box with saffron-colored ribbon.',
    benefits: ['Rich in Butyric Acid', 'High Smoke Point', 'Immunity Booster', 'Easy to Digest'],
    rating: 4.8,
    reviewsCount: 52
  },
  {
    id: 'p5',
    name: 'Bulk 5L Tin',
    price: 3499,
    originalPrice: 4299,
    size: '5L',
    tag: 'Premium Tin',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDah7FDyr0gjfZdCrI0k-CvJ0PiULjARu5DuWlc2dnAMsf0ajtGF8TP3EeuYgktjncFblfffAU7wt1j5AdepKJILneb9iSSgq5lrY2B3YANSm-Nk5prsN0kVX5pm9UESvwhLrG5Cz_UwuNpncE4OioRngZ1chSrBnYn_1KOLP7wNyTT6du4AKb-dsdn3mPICRXGkliWHTi_mFzDflHw1otiLez7G_-Drq9jqsIGQ0XDgLFJUvXznlZqEK6bY8_2c4e_-qy6pKLCQcw',
    description: 'A large, robust 5-liter metallic tin of ghee with traditional Indian motifs laser-etched onto the surface, conveying a sense of abundance and wholesale purity.',
    benefits: ['Rich in Butyric Acid', 'High Smoke Point', 'Immunity Booster', 'Easy to Digest'],
    rating: 4.9,
    reviewsCount: 40
  },
  {
    id: 'p6',
    name: 'Gift Pack (500ml + Spoon)',
    price: 599,
    originalPrice: 799,
    size: '500ml',
    tag: 'Gift Idea',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXTJKiw5AaZQ60Eu1B1ej_pl630i8HbwB8GBf-9QHCv0etQT6S5stnc-kR_9ZVTOBln94yA50n0JRL3nuGPY2WpS7U4fw4PV_HU3ekWDu0YKZBCm-7lNOAQswgwuS7iTydvaKaLxLqxJOM53T0il_F53qACGObYEw3JwzudaUo6dr4BaWlQFvNHaLkNH8QQmZ7TwY1iCd3Kh89Xha8qiLmN3zMhPNwzd9HFysUDvEh3yaCSTe8eVneSHCvQttSl8wBgPowOgmExFM',
    description: 'A beautiful gift set featuring a 500ml glass jar of ghee and a handcrafted dark wooden bilona spoon, resting on a bed of natural straw inside a luxury gift box.',
    benefits: ['Rich in Butyric Acid', 'High Smoke Point', 'Immunity Booster', 'Easy to Digest'],
    rating: 4.9,
    reviewsCount: 78
  },
  {
    id: 'p7',
    name: '1L + 500ml Combo',
    price: 1099,
    originalPrice: 1399,
    size: '1L',
    tag: 'Bundle',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAx_gsOXn6c5HoHhj7Q3jlczl5YB20e57ycoCl9SrC0Jq7p0LNYfM8_xWIC_fAu8PVo5JsJhLYF8HfVxEaALKHkkzf6ZTMS0s9cKBQqAjXhbpKJfkQIhVuJcJP3jd5r72CXsMhXE47Yj1zY_ZaYaJkxp2QslirMkii3Ok2lzjCU-uIk-qM3MvRDp5_GaBW5sQfOCJSxZ30sWdajwy7jlS5OPd3mZq1Qh8HbM-F31N7_kAsfedhfDuPkOScf60jjvyAq_whYus9B0Vw',
    description: 'A tiered arrangement of two jars: one large 1-liter jar and one smaller 500ml jar. Perfect for family use and cooking versatility.',
    benefits: ['Rich in Butyric Acid', 'High Smoke Point', 'Immunity Booster', 'Easy to Digest'],
    rating: 4.8,
    reviewsCount: 31
  },
  {
    id: 'p8',
    name: '2L Family Bundle',
    price: 2799,
    originalPrice: 3499,
    size: '2L',
    tag: 'Bundle',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDicFkdWH-MeWqriHd0OzRTeu893Eovb6ZckxHF5kcGgXJWF771XjX_on0QmnaMzAV52yXCPH3bXJOxoiILF5-0WGjzqLRhzlwwChF83EF-5UFGB6opPXCF2wUmrTwGeoUQ-N2BPjQEu-qqAe_YrWMOJvy00H1LCAURKQ68N8nFzLODycUO5n6oN-xYVyPcr5g-eLQNVCr7Mqh-MEMNn1N1K97Ze_UMFGPGYjbrLSeS67ajCSLJx4Cfqm50pJyQas4ex73nsZ4bt80',
    description: 'Two large 2-liter tin canisters of ghee, positioned symmetrically on a sophisticated marble slab. Conveys stock-up convenience and maximum value.',
    benefits: ['Rich in Butyric Acid', 'High Smoke Point', 'Immunity Booster', 'Easy to Digest'],
    rating: 4.9,
    reviewsCount: 64
  }
];

export const processSteps = [
  {
    icon: 'grass',
    title: '1. Happy Cows',
    description: 'Grass-fed indigenous cows grazing freely in sunlit pastures of ancient lineage.'
  },
  {
    icon: 'water_drop',
    title: '2. Fresh A2 Milk',
    description: 'Hand-milked at dawn to ensure the highest nutrient density and purity.'
  },
  {
    icon: 'local_drink', // fermented/yogurt glass icon
    title: '3. Curd Making',
    description: 'Milk is naturally fermented into curd overnight in traditional clay pots.'
  },
  {
    icon: 'rebase', // wooden whisk symbol-like
    title: '4. Bilona Churning',
    description: 'Curd is churned using bi-directional wooden bilonas to separate fresh makkhan.'
  },
  {
    icon: 'local_fire_department',
    title: '5. Pure Ghee',
    description: 'Makkhan is slow-cooked on firewood to produce golden graininess and heavenly aroma.'
  }
];

export const testimonials = [
  {
    name: 'Priya Sharma',
    rating: 5,
    text: '"The aroma of this ghee reminds me of my grandmother\'s home. It\'s the purest A2 ghee I\'ve found in years. My kids love it on their parathas!"',
    role: 'Mother of two, New Delhi',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_P-868qfVVRT3D876b3ulk484xyYv-ucH66_oz3uZuVzITTHrcrUoPtT-QEf_QeqYeNwt-JaZdpF9Ui13bKNnprcWdCURJLHgjDpvgAKogimfo7k5WWKWm7WqssY-lNoE-hg7L3pO0_dWX1X4nif0pWnxpUXhJMgebo_SkCIHEAZ_1zvfz0YBEgaQIxPX8yzq-Yv3ZLLgw-ETUiQ417w4rypK83zbaO8HOyoTqqjp4kqWZeAKNgHOHhOU_uIdQZ-fxK8QWQkP7sE'
  },
  {
    name: 'Ankit Mehra',
    rating: 5,
    text: '"Switching to GauAmrit was the best health decision for my family. The graininess and flavor are unmatched. Truly a premium product."',
    role: 'Fitness Coach, Mumbai',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAhfYmg1wiDnQfnc71g_Q4rk7gvhrQF_jL6iYegqqZa99GfBf7i-6bwbp3ujzRC4SJYJlweAhn7TnQxZ701mkiQWy3tREzjPvqP9ciKEedBfSYzFN8LkamjX4ALG8r6yj6XWV_O3XDyJDc4dZANfp84cb83Ub8bQBVTZTCO3HgAiBIc0i3-FWo66cGau-Wdq3GVlqj51DSrWPKHlvcbo9IFfx59kunFQIKhAE5jaDteQudXcsiEEm9-iSx3i0ot3oBuJdPFQohh_c'
  },
  {
    name: 'Sita Varma',
    rating: 5,
    text: '"The transparency about their Bilona process is what won me over. GauAmrit Ghee has become an essential part of our daily wellness ritual."',
    role: 'Nutritionist, Bangalore',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeipGuPD6cG27Ek8LaAC9QjGoadhm1Lzss1lGL0tifiCRwvcljpymxvBF_ijSz1vY2jCNl6GQ8bYeIomaCyDUG4BaRJcjuCO_XD87IKf0N1PPc80AjuKxmCdXziAbkwwZiDJlCZuQ5SGU86L8h12lHhFS_EAURD6oGBMWYy_jBB9d7a2FuOalFUjixHLIxh616MfqPfPtISsfmAIl4n5tnnH848hilUnK8P9HYbzHEtO3321W4w-0Z9MzjZisuwtKeIMOq8cgB4I0'
  }
];
