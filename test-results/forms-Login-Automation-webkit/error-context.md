# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: forms.spec.js >> Login Automation
- Location: tests\forms.spec.js:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#username')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4]:
      - /url: /
  - generic [ref=e8]:
    - generic [ref=e11]:
      - generic [ref=e12]: Elements
      - generic [ref=e24]:
        - generic [ref=e25] [cursor=pointer]: Forms
        - list [ref=e38]:
          - listitem [ref=e39] [cursor=pointer]:
            - link "Practice Form" [ref=e40]:
              - /url: ""
      - generic [ref=e43]: Alerts, Frame & Windows
      - generic [ref=e55]: Widgets
      - generic [ref=e68]: Interactions
      - generic [ref=e80]: Book Store Application
    - generic [ref=e93]:
      - heading "Practice Form" [level=1] [ref=e94]
      - heading "Student Registration Form" [level=5] [ref=e95]
      - generic [ref=e96]:
        - generic [ref=e97]:
          - generic [ref=e98]: Name
          - textbox "First Name" [required] [ref=e101]
          - textbox "Last Name" [required] [ref=e103]
        - generic [ref=e104]:
          - generic [ref=e105]: Email
          - textbox "name@example.com" [ref=e108]
        - generic [ref=e109]:
          - generic [ref=e110]: Gender
          - generic [ref=e111]:
            - generic [ref=e112]:
              - radio "Male" [ref=e113]
              - generic [ref=e114]: Male
            - generic [ref=e115]:
              - radio "Female" [ref=e116]
              - generic [ref=e117]: Female
            - generic [ref=e118]:
              - radio "Other" [ref=e119]
              - generic [ref=e120]: Other
        - generic [ref=e121]:
          - generic [ref=e122]: Mobile(10 Digits)
          - textbox "Mobile Number" [required] [ref=e125]
        - generic [ref=e126]:
          - generic [ref=e127]: Date of Birth
          - textbox [ref=e132]: 31 Dec 2026
        - generic [ref=e133]:
          - generic [ref=e134]: Subjects
          - generic [ref=e137]:
            - log [ref=e139]
            - combobox [ref=e143]
        - generic [ref=e146]:
          - generic [ref=e147]: Hobbies
          - generic [ref=e149]:
            - generic [ref=e150]:
              - checkbox "Sports" [ref=e151]
              - generic [ref=e152]: Sports
            - generic [ref=e153]:
              - checkbox "Reading" [ref=e154]
              - generic [ref=e155]: Reading
            - generic [ref=e156]:
              - checkbox "Music" [ref=e157]
              - generic [ref=e158]: Music
        - generic [ref=e159]:
          - generic [ref=e160]: Picture
          - button "Choose File" [ref=e163] [cursor=pointer]
        - generic [ref=e164]:
          - generic [ref=e165]: Current Address
          - textbox "Current Address" [ref=e168]
        - generic [ref=e169]:
          - generic [ref=e170]: State and City
          - generic [ref=e173]:
            - log [ref=e175]
            - generic [ref=e177]:
              - generic [ref=e178]: Select State
              - combobox [ref=e180]
          - generic [ref=e186]:
            - generic:
              - log
              - generic: Select City
        - button "Submit" [ref=e189] [cursor=pointer]
    - iframe [ref=e198]:
      - /baseURI: https://demoqa.com/automation-practice-form
      - generic [ref=f10e1]:
        - generic [ref=f10e5]:
          - generic "Reserve Bank of India" [ref=f10e6]:
            - link "CKYC ನಂಬರ್‌ ಪಡೆಯಿರಿ." [ref=f10e8] [cursor=pointer]:
              - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CkyGYF_w1a-ndGeGJk7QPpPS_-A_h6PmBjAHuvvDIqxaZj-WCl0kQASDG-9Z5YOXq5YO0DqABwpGtxD7IAQGpAsVBUnk17EY-4AIAqAMByAMKqgSaAk_QhnGqS6oW02Rjl_hf5NjcGgMZQ-RX3x1Yp-hhrPgeoqpz7D0fJk_IffZrCIpFC5zjLvvjZUWdOcPiTKRFYnwltVtUhwtjmxs2hQm88wz1vwZQfHMxDHVHspZmXtYFGMybpaKP2nj7lvKeHVsAhkeb01fccGUehK2j_CFv4ju6Cf3Abj_Cw8NG5a-hYekW-JR_LjljhvY3kiBAp8W7jbS9ny6GDAIhfkSIUe6iroYIrt0WBcmHWHX-LLKyOIbOfvNTdNuGojJu-dZx9QazUSnaEOV0-7KixfbhpPko4TOt8sK42Ht1fSt2VXQb5tnyWASUrhmFZfuFX5561SXlcf0WtKqrBBC4lVsCIbY4vTlaXHvXCU27NXyAPsAE4YLRsvEF4AQBiAWEmJrhW4AHwsn9oxmoB6nrsQKoB6fMsQKoB-LYsQKoB6jtsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AYSL39wTpYhvLT7of9mANgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJ7-HWlYUQTv-ACgOYCwHICwGiDAOQAQGqDQJJTsgNAeINEwiuuNTuh_2YAxXhxIQAHST6D__qDRMIr53V7of9mAMV4cSEAB0k-g__iA7___________8B2BMDiBQE0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAAIC2_kASCjYxNjg1NzY1MDUYAbIYCRICwVwYASIBANAYAbIZATfCGQIIAQ&gclid=EAIaIQobChMIqcXx7of9mAMV4cSEAB0k-g__EAEYASAAEgJ9ZfD_BwE&num=1&cid=CAQSmgIAogo4dXlKJDfBdHyEe-GTv3n9wSrK7G8wjim42_dR0QuwYCpXpjMMtJvjUQ1AjLqJJn-QhDJVRcWi4xKHJE0THMO9YFM93PbNiZDB2tNh4QaPJeeyFsIXZVcGneuN1jRs-FXkkEHXRCCVLZnWut2ARna9cRmGDl7A7MO6YzsD7daOR3isgN9uR69nscvZBt0SKrbd1lVRuQZxKzkqegVy1qSv_o4BQMrJ6IfkOQDG4QmBaFIKWIqxKRNwRaTmjd63S-4EYCNG52KKIJZ9sqhfqnBQBU6WC-RP-p1Zuru1egrlUu92Q3tFvaBlixrWkJoDwB3gwm41shRZXiB35uifp7ao7l5qEGS3rXNPfQPpm4AMKRQyBCfNkm0YAQ&sig=AOD64_0JNS7SINFjmhKqQoRHgxW_NqLqig&rf=4&nb=0&adurl=https://rbikehtahai.rbi.org.in/kannada/ckycr.html%3Fgad_source%3D5%26gad_campaignid%3D24631479300
          - link "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಥವಾ https:// ckycindia.in ಗೆ ಭೇಟಿ ನೀಡಿ." [ref=f10e10] [cursor=pointer]:
            - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CkyGYF_w1a-ndGeGJk7QPpPS_-A_h6PmBjAHuvvDIqxaZj-WCl0kQASDG-9Z5YOXq5YO0DqABwpGtxD7IAQGpAsVBUnk17EY-4AIAqAMByAMKqgSaAk_QhnGqS6oW02Rjl_hf5NjcGgMZQ-RX3x1Yp-hhrPgeoqpz7D0fJk_IffZrCIpFC5zjLvvjZUWdOcPiTKRFYnwltVtUhwtjmxs2hQm88wz1vwZQfHMxDHVHspZmXtYFGMybpaKP2nj7lvKeHVsAhkeb01fccGUehK2j_CFv4ju6Cf3Abj_Cw8NG5a-hYekW-JR_LjljhvY3kiBAp8W7jbS9ny6GDAIhfkSIUe6iroYIrt0WBcmHWHX-LLKyOIbOfvNTdNuGojJu-dZx9QazUSnaEOV0-7KixfbhpPko4TOt8sK42Ht1fSt2VXQb5tnyWASUrhmFZfuFX5561SXlcf0WtKqrBBC4lVsCIbY4vTlaXHvXCU27NXyAPsAE4YLRsvEF4AQBiAWEmJrhW4AHwsn9oxmoB6nrsQKoB6fMsQKoB-LYsQKoB6jtsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AYSL39wTpYhvLT7of9mANgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJ7-HWlYUQTv-ACgOYCwHICwGiDAOQAQGqDQJJTsgNAeINEwiuuNTuh_2YAxXhxIQAHST6D__qDRMIr53V7of9mAMV4cSEAB0k-g__iA7___________8B2BMDiBQE0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAAIC2_kASCjYxNjg1NzY1MDUYAbIYCRICwVwYASIBANAYAbIZATfCGQIIAQ&gclid=EAIaIQobChMIqcXx7of9mAMV4cSEAB0k-g__EAEYASAAEgJ9ZfD_BwE&num=1&cid=CAQSmgIAogo4dXlKJDfBdHyEe-GTv3n9wSrK7G8wjim42_dR0QuwYCpXpjMMtJvjUQ1AjLqJJn-QhDJVRcWi4xKHJE0THMO9YFM93PbNiZDB2tNh4QaPJeeyFsIXZVcGneuN1jRs-FXkkEHXRCCVLZnWut2ARna9cRmGDl7A7MO6YzsD7daOR3isgN9uR69nscvZBt0SKrbd1lVRuQZxKzkqegVy1qSv_o4BQMrJ6IfkOQDG4QmBaFIKWIqxKRNwRaTmjd63S-4EYCNG52KKIJZ9sqhfqnBQBU6WC-RP-p1Zuru1egrlUu92Q3tFvaBlixrWkJoDwB3gwm41shRZXiB35uifp7ao7l5qEGS3rXNPfQPpm4AMKRQyBCfNkm0YAQ&sig=AOD64_0JNS7SINFjmhKqQoRHgxW_NqLqig&rf=4&nb=7&adurl=https://rbikehtahai.rbi.org.in/kannada/ckycr.html%3Fgad_source%3D5%26gad_campaignid%3D24631479300
            - text: ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಥವಾ https://ckycindia.in ಗೆ ಭೇಟಿ ನೀಡಿ.
          - generic "Reserve Bank of India" [ref=f10e11]:
            - link "Reserve Bank of India" [ref=f10e12] [cursor=pointer]:
              - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CkyGYF_w1a-ndGeGJk7QPpPS_-A_h6PmBjAHuvvDIqxaZj-WCl0kQASDG-9Z5YOXq5YO0DqABwpGtxD7IAQGpAsVBUnk17EY-4AIAqAMByAMKqgSaAk_QhnGqS6oW02Rjl_hf5NjcGgMZQ-RX3x1Yp-hhrPgeoqpz7D0fJk_IffZrCIpFC5zjLvvjZUWdOcPiTKRFYnwltVtUhwtjmxs2hQm88wz1vwZQfHMxDHVHspZmXtYFGMybpaKP2nj7lvKeHVsAhkeb01fccGUehK2j_CFv4ju6Cf3Abj_Cw8NG5a-hYekW-JR_LjljhvY3kiBAp8W7jbS9ny6GDAIhfkSIUe6iroYIrt0WBcmHWHX-LLKyOIbOfvNTdNuGojJu-dZx9QazUSnaEOV0-7KixfbhpPko4TOt8sK42Ht1fSt2VXQb5tnyWASUrhmFZfuFX5561SXlcf0WtKqrBBC4lVsCIbY4vTlaXHvXCU27NXyAPsAE4YLRsvEF4AQBiAWEmJrhW4AHwsn9oxmoB6nrsQKoB6fMsQKoB-LYsQKoB6jtsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AYSL39wTpYhvLT7of9mANgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJ7-HWlYUQTv-ACgOYCwHICwGiDAOQAQGqDQJJTsgNAeINEwiuuNTuh_2YAxXhxIQAHST6D__qDRMIr53V7of9mAMV4cSEAB0k-g__iA7___________8B2BMDiBQE0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAAIC2_kASCjYxNjg1NzY1MDUYAbIYCRICwVwYASIBANAYAbIZATfCGQIIAQ&gclid=EAIaIQobChMIqcXx7of9mAMV4cSEAB0k-g__EAEYASAAEgJ9ZfD_BwE&num=1&cid=CAQSmgIAogo4dXlKJDfBdHyEe-GTv3n9wSrK7G8wjim42_dR0QuwYCpXpjMMtJvjUQ1AjLqJJn-QhDJVRcWi4xKHJE0THMO9YFM93PbNiZDB2tNh4QaPJeeyFsIXZVcGneuN1jRs-FXkkEHXRCCVLZnWut2ARna9cRmGDl7A7MO6YzsD7daOR3isgN9uR69nscvZBt0SKrbd1lVRuQZxKzkqegVy1qSv_o4BQMrJ6IfkOQDG4QmBaFIKWIqxKRNwRaTmjd63S-4EYCNG52KKIJZ9sqhfqnBQBU6WC-RP-p1Zuru1egrlUu92Q3tFvaBlixrWkJoDwB3gwm41shRZXiB35uifp7ao7l5qEGS3rXNPfQPpm4AMKRQyBCfNkm0YAQ&sig=AOD64_0JNS7SINFjmhKqQoRHgxW_NqLqig&rf=4&nb=1&adurl=https://rbikehtahai.rbi.org.in/kannada/ckycr.html%3Fgad_source%3D5%26gad_campaignid%3D24631479300
          - link "Learn More" [ref=f10e14] [cursor=pointer]:
            - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CkyGYF_w1a-ndGeGJk7QPpPS_-A_h6PmBjAHuvvDIqxaZj-WCl0kQASDG-9Z5YOXq5YO0DqABwpGtxD7IAQGpAsVBUnk17EY-4AIAqAMByAMKqgSaAk_QhnGqS6oW02Rjl_hf5NjcGgMZQ-RX3x1Yp-hhrPgeoqpz7D0fJk_IffZrCIpFC5zjLvvjZUWdOcPiTKRFYnwltVtUhwtjmxs2hQm88wz1vwZQfHMxDHVHspZmXtYFGMybpaKP2nj7lvKeHVsAhkeb01fccGUehK2j_CFv4ju6Cf3Abj_Cw8NG5a-hYekW-JR_LjljhvY3kiBAp8W7jbS9ny6GDAIhfkSIUe6iroYIrt0WBcmHWHX-LLKyOIbOfvNTdNuGojJu-dZx9QazUSnaEOV0-7KixfbhpPko4TOt8sK42Ht1fSt2VXQb5tnyWASUrhmFZfuFX5561SXlcf0WtKqrBBC4lVsCIbY4vTlaXHvXCU27NXyAPsAE4YLRsvEF4AQBiAWEmJrhW4AHwsn9oxmoB6nrsQKoB6fMsQKoB-LYsQKoB6jtsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AYSL39wTpYhvLT7of9mANgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJ7-HWlYUQTv-ACgOYCwHICwGiDAOQAQGqDQJJTsgNAeINEwiuuNTuh_2YAxXhxIQAHST6D__qDRMIr53V7of9mAMV4cSEAB0k-g__iA7___________8B2BMDiBQE0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAAIC2_kASCjYxNjg1NzY1MDUYAbIYCRICwVwYASIBANAYAbIZATfCGQIIAQ&gclid=EAIaIQobChMIqcXx7of9mAMV4cSEAB0k-g__EAEYASAAEgJ9ZfD_BwE&num=1&cid=CAQSmgIAogo4dXlKJDfBdHyEe-GTv3n9wSrK7G8wjim42_dR0QuwYCpXpjMMtJvjUQ1AjLqJJn-QhDJVRcWi4xKHJE0THMO9YFM93PbNiZDB2tNh4QaPJeeyFsIXZVcGneuN1jRs-FXkkEHXRCCVLZnWut2ARna9cRmGDl7A7MO6YzsD7daOR3isgN9uR69nscvZBt0SKrbd1lVRuQZxKzkqegVy1qSv_o4BQMrJ6IfkOQDG4QmBaFIKWIqxKRNwRaTmjd63S-4EYCNG52KKIJZ9sqhfqnBQBU6WC-RP-p1Zuru1egrlUu92Q3tFvaBlixrWkJoDwB3gwm41shRZXiB35uifp7ao7l5qEGS3rXNPfQPpm4AMKRQyBCfNkm0YAQ&sig=AOD64_0JNS7SINFjmhKqQoRHgxW_NqLqig&rf=4&nb=8&adurl=https://rbikehtahai.rbi.org.in/kannada/ckycr.html%3Fgad_source%3D5%26gad_campaignid%3D24631479300
        - generic [ref=f10e18]:
          - link [ref=f10e20] [cursor=pointer]:
            - /url: https://adssettings.google.com/whythisad?source=display&reasons=AUJd0FkxwShOjnQ4abY_uw2T3iqvJJ6FXxlCjd3AP18V0GsekbvBgMtGcDbfm6hUlsOe0MWH3arihHd3--7p3e7vG9Z7JOoddmUB-A9If_98CDCGy-vQORGOgfuiTJ2dfpPUeBIYlSSnkMStrDTuquDNof5XLOK5BnZ4ypc39SYqbRlbNfjMMlsqJMsN9yOE81r65U9aNkFbix-WkEZMU6kv7xdstiibXkG-SQhWww2EUXwsXILrk-YdE_c87HKgYsyKqBQ987Y3oxbX7UqbEsuHi5LOzLW2Tyx1ZdBRmZLrmIHSNIwZDTcbGLpY29Yf3RCgexCQ19cYsQi7GKdkBOvGJoH1XYpkitdaVvmPZrAvjUdkwQE_s5-cbK-ArgNC-PUO7lFFYT3Bd340iD39i26ygwkSOOFyglOalKto0uGsgvEy3PEjSXb8JG4eFKw3GvzlAZS7LUlNHzMglHB_hAtshjq7ebIex2FgOdgpOv5Fcx4PgEHYuPkM8nD6KJrItNoqj8zQeNAV6ZVYjP1ou77ypkq-ToMfPqZarLxbMul0l2DPRQ3zVv8oqcTV3e_HFF-GnBkOLyU09IQ78u15jsvfTzXRmXhziLtjdKjszkyK2d6hiPWu8MDhDejIKses-dpp5BmPoHmPAUbYbwtTGTr-VMhT27XuWGL9SqJ5tjyxEF5KrHnaAie3E5QvhQEaR3_UGslBXaYcUB5R-asaNRwltdq7MqPgQKPvmP5p5_NgBAD-epkoq6_FcLybvOFXhefB-RfGwKVZFtS9ZrA2d1fsDfzmS8-ul_mddOuxSVCmemTFeDiPVKujs_SZAjlHfPde-MglV1C2k3FMaTbVaZpkGYX9R8ovV70uMz6Mb72DAZL-2mu8AzQsRRX4qPB6IZi16msUOb3ZCYE5L3mtO7ONMni_DIleHJx5hfjcYgUwxcggKW7CWln78zbcLBnjMA3c6k2dsX6q6ze16iKrXaCuL-mNS-7l84Fegzr3FklzNs9J0WtrfRu4PNjfTAHs2Au-cJt6uyU3uchb8ZMr-CE0zLMF5Gu_LTs0P71DDkix2N5_3Hlee1iCleBO8k-pML0Jfpn4_Vct-QgrmB0PyW2tMRQ7zPIaLj5gGbrDE5G2Xx0GluwbqMrEz7BY3YO1lmRqDFa-_IQchVAczUYe98Dnp8oghd2nSgadSDPH-2yPlAlvQhiUlnXUOzuu9PXBU1UoK2A3VGE5VKPgpwNWwuY1KFVuRiGN5YX6WGpMJDBwF9eFXnfrxy-HvlrFcspT3PMJkTMegVzNJiDxpgwPURQQuL3UwiNkxf1yYu3khXvntDVZwi3lRCnwFPXxAcMePYUGwwBDsEQDzOamnNtEkCZoDezOZqvFcmllWAP8iu-WNgr__bKVu2yrFhQ3OxE8EHkUkJR5bHhuoCKcgTjeSguZ1EK7Xp3dXSEe9UuqK0_XWm7XTVEE2oXA7ouCK-wxY3UUeoHOJgvu_e5eYqqT24bT4oQAmdGvMXZMGwDR861eynyi2o3yk4Bt-J67fE1RGqIMAYE0T-jCVa3fIZEijhBJnrArJ0pBqMNcYqPj2T6mHU0Tde4iZyqbVFJ7OpGWNyXulYFTKMwu57vRT-vNTA9n-cmv1PyAY46greRxndNp3vxqHx1YjzYITqmJ2xuxi8yCBquYsdLEoE9RjS8o4jewIJCbeag6n5TPjOfA5dBVub1fd7tJ7hhICMxG9RUxAt5_ZOb2GlWrOrjpm-3f0V2KsWzFj1sfwdIt_m4mMwsWOgfwhM7Dw2MRAhebX5sSMGgg1cwQezju6cgl5R_t6k7AMhezW3k72DoVMRTy_DCdp7cjewKXewVKX8fE8vq9Dl4f4dgOFM2UJKWbai7xl6BeXLZZ7GeSCT4nNaVaK5JCUXcjGED1pgbsSAFsxOS3BM_B3xJjibKYs_YAuaXI3IFY1i5G-gLFvmd3cZKWGfWH58HAJCrg0gVkwOUPrIbcBaOllSa9m6DksODM0adfOzeeE1ga-4eMBdPqlI5MmirVCrxnPFS81YseLQ5otnzUvHUv4o5o4azaAemmt8DfE1Op2Ymh5aT5tYV-q4VRAInwBJq0CPldKcf1OwU7-JpNwAA0K5KQ-mMjgZ53LIxRX3GQOzdAcyjWBL-2Z1lIdqXOBbbcZ8r3N7wcJoRPMPvlIH8rAhar9f4YXFvg0LprT_FCFvoUvVrRVS4duxmu_F68Ct9GXkLqXvc8u3ZlFOXFjfwTytRX0UaSaiBP0nD33SvOUrEF_JibiX3-eVB7S45OhdVzc1gyuuHpgPObBKLqZYnBnYl6RbDA74uRq17aNp_VA6zdbugcdmIPUnYwkX0M_JnPo4lfFqPsHzlyDXpR89VObWAYR8C8DE3NRusMGEYP4zYjk7C6VTAUDYb5N1sJwGbXXUg5MrLnr04_-AM5WT5M0o5fsSSa76S47s7h-Vg-nbRqCpLxD1Rx9zjEsG9BkMyQmGc0mwMPgTr1C4NcLyQyqZHv3TItTrDTxd1j7kECF5AqizS9VM_hknkdqbrLY3ReFvjw-OcaXjFGXOMRGge7MwK_kjyHsBXgHDRMJVmPSIAVDy-h_DC8UOfdYu5br3Xiet21taDkH4_GSDUv3Zb-X_PWqOCBgc_sWL2l8o9a0RAHsaGBA_5ldQA2yRHWzPcL2ChcN3Rgti4DCvmdnpD9OCOOyrSOyz68o42kxIfcfl1lnsyKAtt961ne_ms7uan5gdkpial2jcJtln-in1Y-KUHur-AyCXYnjLrOgtkjWmYD6FPNSSE0WbC1-P3cmM8lbBJ7uGd5EpXzouhXA1xeL1PV76iRcDXcv6o0EvWbo5cONpNbe0-w5EQGdOESh07181DTQf0vFySgvPyJbJQ3iejaRUESCvUTRZAJYZxwLx05T6m8PvVTL9NuxEeuZPUxHA5Yyjz4pvl9IaqYMX3LhHD7RPaEiTXUE__vyphk9tCSMOqt9RoWJwxM6mcYWsXwM_lFWol4SnJtu_opEXTB9fH0d2Rbo_SwPi04pycJAlI3Q4sVlALKgOiUjnXFpF5KLFVRq0Xf07ZtnAeb5bW0BJgq1SGfjuuvWpdI_Nq-WK1su339FIUqwb_BA9M4e4eezVBdkGHEPLcRP5fKVhxnpzFUrfOGGbtTm5hyjUnDwP8hUEuOH13F2mmROZl9QQimBxUks9pQP02U6Z0na4COa7W6uJ89XZMf2z1lW6dI8MBSGd-NJ4lE&opi=122715837
          - link [ref=f10e24] [cursor=pointer]:
            - /url: https://adssettings.google.com/whythisad?source=display&reasons=AUJd0FkxwShOjnQ4abY_uw2T3iqvJJ6FXxlCjd3AP18V0GsekbvBgMtGcDbfm6hUlsOe0MWH3arihHd3--7p3e7vG9Z7JOoddmUB-A9If_98CDCGy-vQORGOgfuiTJ2dfpPUeBIYlSSnkMStrDTuquDNof5XLOK5BnZ4ypc39SYqbRlbNfjMMlsqJMsN9yOE81r65U9aNkFbix-WkEZMU6kv7xdstiibXkG-SQhWww2EUXwsXILrk-YdE_c87HKgYsyKqBQ987Y3oxbX7UqbEsuHi5LOzLW2Tyx1ZdBRmZLrmIHSNIwZDTcbGLpY29Yf3RCgexCQ19cYsQi7GKdkBOvGJoH1XYpkitdaVvmPZrAvjUdkwQE_s5-cbK-ArgNC-PUO7lFFYT3Bd340iD39i26ygwkSOOFyglOalKto0uGsgvEy3PEjSXb8JG4eFKw3GvzlAZS7LUlNHzMglHB_hAtshjq7ebIex2FgOdgpOv5Fcx4PgEHYuPkM8nD6KJrItNoqj8zQeNAV6ZVYjP1ou77ypkq-ToMfPqZarLxbMul0l2DPRQ3zVv8oqcTV3e_HFF-GnBkOLyU09IQ78u15jsvfTzXRmXhziLtjdKjszkyK2d6hiPWu8MDhDejIKses-dpp5BmPoHmPAUbYbwtTGTr-VMhT27XuWGL9SqJ5tjyxEF5KrHnaAie3E5QvhQEaR3_UGslBXaYcUB5R-asaNRwltdq7MqPgQKPvmP5p5_NgBAD-epkoq6_FcLybvOFXhefB-RfGwKVZFtS9ZrA2d1fsDfzmS8-ul_mddOuxSVCmemTFeDiPVKujs_SZAjlHfPde-MglV1C2k3FMaTbVaZpkGYX9R8ovV70uMz6Mb72DAZL-2mu8AzQsRRX4qPB6IZi16msUOb3ZCYE5L3mtO7ONMni_DIleHJx5hfjcYgUwxcggKW7CWln78zbcLBnjMA3c6k2dsX6q6ze16iKrXaCuL-mNS-7l84Fegzr3FklzNs9J0WtrfRu4PNjfTAHs2Au-cJt6uyU3uchb8ZMr-CE0zLMF5Gu_LTs0P71DDkix2N5_3Hlee1iCleBO8k-pML0Jfpn4_Vct-QgrmB0PyW2tMRQ7zPIaLj5gGbrDE5G2Xx0GluwbqMrEz7BY3YO1lmRqDFa-_IQchVAczUYe98Dnp8oghd2nSgadSDPH-2yPlAlvQhiUlnXUOzuu9PXBU1UoK2A3VGE5VKPgpwNWwuY1KFVuRiGN5YX6WGpMJDBwF9eFXnfrxy-HvlrFcspT3PMJkTMegVzNJiDxpgwPURQQuL3UwiNkxf1yYu3khXvntDVZwi3lRCnwFPXxAcMePYUGwwBDsEQDzOamnNtEkCZoDezOZqvFcmllWAP8iu-WNgr__bKVu2yrFhQ3OxE8EHkUkJR5bHhuoCKcgTjeSguZ1EK7Xp3dXSEe9UuqK0_XWm7XTVEE2oXA7ouCK-wxY3UUeoHOJgvu_e5eYqqT24bT4oQAmdGvMXZMGwDR861eynyi2o3yk4Bt-J67fE1RGqIMAYE0T-jCVa3fIZEijhBJnrArJ0pBqMNcYqPj2T6mHU0Tde4iZyqbVFJ7OpGWNyXulYFTKMwu57vRT-vNTA9n-cmv1PyAY46greRxndNp3vxqHx1YjzYITqmJ2xuxi8yCBquYsdLEoE9RjS8o4jewIJCbeag6n5TPjOfA5dBVub1fd7tJ7hhICMxG9RUxAt5_ZOb2GlWrOrjpm-3f0V2KsWzFj1sfwdIt_m4mMwsWOgfwhM7Dw2MRAhebX5sSMGgg1cwQezju6cgl5R_t6k7AMhezW3k72DoVMRTy_DCdp7cjewKXewVKX8fE8vq9Dl4f4dgOFM2UJKWbai7xl6BeXLZZ7GeSCT4nNaVaK5JCUXcjGED1pgbsSAFsxOS3BM_B3xJjibKYs_YAuaXI3IFY1i5G-gLFvmd3cZKWGfWH58HAJCrg0gVkwOUPrIbcBaOllSa9m6DksODM0adfOzeeE1ga-4eMBdPqlI5MmirVCrxnPFS81YseLQ5otnzUvHUv4o5o4azaAemmt8DfE1Op2Ymh5aT5tYV-q4VRAInwBJq0CPldKcf1OwU7-JpNwAA0K5KQ-mMjgZ53LIxRX3GQOzdAcyjWBL-2Z1lIdqXOBbbcZ8r3N7wcJoRPMPvlIH8rAhar9f4YXFvg0LprT_FCFvoUvVrRVS4duxmu_F68Ct9GXkLqXvc8u3ZlFOXFjfwTytRX0UaSaiBP0nD33SvOUrEF_JibiX3-eVB7S45OhdVzc1gyuuHpgPObBKLqZYnBnYl6RbDA74uRq17aNp_VA6zdbugcdmIPUnYwkX0M_JnPo4lfFqPsHzlyDXpR89VObWAYR8C8DE3NRusMGEYP4zYjk7C6VTAUDYb5N1sJwGbXXUg5MrLnr04_-AM5WT5M0o5fsSSa76S47s7h-Vg-nbRqCpLxD1Rx9zjEsG9BkMyQmGc0mwMPgTr1C4NcLyQyqZHv3TItTrDTxd1j7kECF5AqizS9VM_hknkdqbrLY3ReFvjw-OcaXjFGXOMRGge7MwK_kjyHsBXgHDRMJVmPSIAVDy-h_DC8UOfdYu5br3Xiet21taDkH4_GSDUv3Zb-X_PWqOCBgc_sWL2l8o9a0RAHsaGBA_5ldQA2yRHWzPcL2ChcN3Rgti4DCvmdnpD9OCOOyrSOyz68o42kxIfcfl1lnsyKAtt961ne_ms7uan5gdkpial2jcJtln-in1Y-KUHur-AyCXYnjLrOgtkjWmYD6FPNSSE0WbC1-P3cmM8lbBJ7uGd5EpXzouhXA1xeL1PV76iRcDXcv6o0EvWbo5cONpNbe0-w5EQGdOESh07181DTQf0vFySgvPyJbJQ3iejaRUESCvUTRZAJYZxwLx05T6m8PvVTL9NuxEeuZPUxHA5Yyjz4pvl9IaqYMX3LhHD7RPaEiTXUE__vyphk9tCSMOqt9RoWJwxM6mcYWsXwM_lFWol4SnJtu_opEXTB9fH0d2Rbo_SwPi04pycJAlI3Q4sVlALKgOiUjnXFpF5KLFVRq0Xf07ZtnAeb5bW0BJgq1SGfjuuvWpdI_Nq-WK1su339FIUqwb_BA9M4e4eezVBdkGHEPLcRP5fKVhxnpzFUrfOGGbtTm5hyjUnDwP8hUEuOH13F2mmROZl9QQimBxUks9pQP02U6Z0na4COa7W6uJ89XZMf2z1lW6dI8MBSGd-NJ4lE&opi=122715837
        - generic [aria-hidden] [ref=f10e27] [cursor=pointer]
        - generic [ref=f10e40]:
          - generic [ref=f10e41] [cursor=pointer]
          - generic [ref=f10e45]: Ads by
          - generic [ref=f10e50]:
            - generic [ref=f10e51]: Ad options
            - generic [ref=f10e54]: Send feedback
            - link [ref=f10e58] [cursor=pointer]:
              - /url: https://adssettings.google.com/whythisad?source=display&reasons=AUJd0FkxwShOjnQ4abY_uw2T3iqvJJ6FXxlCjd3AP18V0GsekbvBgMtGcDbfm6hUlsOe0MWH3arihHd3--7p3e7vG9Z7JOoddmUB-A9If_98CDCGy-vQORGOgfuiTJ2dfpPUeBIYlSSnkMStrDTuquDNof5XLOK5BnZ4ypc39SYqbRlbNfjMMlsqJMsN9yOE81r65U9aNkFbix-WkEZMU6kv7xdstiibXkG-SQhWww2EUXwsXILrk-YdE_c87HKgYsyKqBQ987Y3oxbX7UqbEsuHi5LOzLW2Tyx1ZdBRmZLrmIHSNIwZDTcbGLpY29Yf3RCgexCQ19cYsQi7GKdkBOvGJoH1XYpkitdaVvmPZrAvjUdkwQE_s5-cbK-ArgNC-PUO7lFFYT3Bd340iD39i26ygwkSOOFyglOalKto0uGsgvEy3PEjSXb8JG4eFKw3GvzlAZS7LUlNHzMglHB_hAtshjq7ebIex2FgOdgpOv5Fcx4PgEHYuPkM8nD6KJrItNoqj8zQeNAV6ZVYjP1ou77ypkq-ToMfPqZarLxbMul0l2DPRQ3zVv8oqcTV3e_HFF-GnBkOLyU09IQ78u15jsvfTzXRmXhziLtjdKjszkyK2d6hiPWu8MDhDejIKses-dpp5BmPoHmPAUbYbwtTGTr-VMhT27XuWGL9SqJ5tjyxEF5KrHnaAie3E5QvhQEaR3_UGslBXaYcUB5R-asaNRwltdq7MqPgQKPvmP5p5_NgBAD-epkoq6_FcLybvOFXhefB-RfGwKVZFtS9ZrA2d1fsDfzmS8-ul_mddOuxSVCmemTFeDiPVKujs_SZAjlHfPde-MglV1C2k3FMaTbVaZpkGYX9R8ovV70uMz6Mb72DAZL-2mu8AzQsRRX4qPB6IZi16msUOb3ZCYE5L3mtO7ONMni_DIleHJx5hfjcYgUwxcggKW7CWln78zbcLBnjMA3c6k2dsX6q6ze16iKrXaCuL-mNS-7l84Fegzr3FklzNs9J0WtrfRu4PNjfTAHs2Au-cJt6uyU3uchb8ZMr-CE0zLMF5Gu_LTs0P71DDkix2N5_3Hlee1iCleBO8k-pML0Jfpn4_Vct-QgrmB0PyW2tMRQ7zPIaLj5gGbrDE5G2Xx0GluwbqMrEz7BY3YO1lmRqDFa-_IQchVAczUYe98Dnp8oghd2nSgadSDPH-2yPlAlvQhiUlnXUOzuu9PXBU1UoK2A3VGE5VKPgpwNWwuY1KFVuRiGN5YX6WGpMJDBwF9eFXnfrxy-HvlrFcspT3PMJkTMegVzNJiDxpgwPURQQuL3UwiNkxf1yYu3khXvntDVZwi3lRCnwFPXxAcMePYUGwwBDsEQDzOamnNtEkCZoDezOZqvFcmllWAP8iu-WNgr__bKVu2yrFhQ3OxE8EHkUkJR5bHhuoCKcgTjeSguZ1EK7Xp3dXSEe9UuqK0_XWm7XTVEE2oXA7ouCK-wxY3UUeoHOJgvu_e5eYqqT24bT4oQAmdGvMXZMGwDR861eynyi2o3yk4Bt-J67fE1RGqIMAYE0T-jCVa3fIZEijhBJnrArJ0pBqMNcYqPj2T6mHU0Tde4iZyqbVFJ7OpGWNyXulYFTKMwu57vRT-vNTA9n-cmv1PyAY46greRxndNp3vxqHx1YjzYITqmJ2xuxi8yCBquYsdLEoE9RjS8o4jewIJCbeag6n5TPjOfA5dBVub1fd7tJ7hhICMxG9RUxAt5_ZOb2GlWrOrjpm-3f0V2KsWzFj1sfwdIt_m4mMwsWOgfwhM7Dw2MRAhebX5sSMGgg1cwQezju6cgl5R_t6k7AMhezW3k72DoVMRTy_DCdp7cjewKXewVKX8fE8vq9Dl4f4dgOFM2UJKWbai7xl6BeXLZZ7GeSCT4nNaVaK5JCUXcjGED1pgbsSAFsxOS3BM_B3xJjibKYs_YAuaXI3IFY1i5G-gLFvmd3cZKWGfWH58HAJCrg0gVkwOUPrIbcBaOllSa9m6DksODM0adfOzeeE1ga-4eMBdPqlI5MmirVCrxnPFS81YseLQ5otnzUvHUv4o5o4azaAemmt8DfE1Op2Ymh5aT5tYV-q4VRAInwBJq0CPldKcf1OwU7-JpNwAA0K5KQ-mMjgZ53LIxRX3GQOzdAcyjWBL-2Z1lIdqXOBbbcZ8r3N7wcJoRPMPvlIH8rAhar9f4YXFvg0LprT_FCFvoUvVrRVS4duxmu_F68Ct9GXkLqXvc8u3ZlFOXFjfwTytRX0UaSaiBP0nD33SvOUrEF_JibiX3-eVB7S45OhdVzc1gyuuHpgPObBKLqZYnBnYl6RbDA74uRq17aNp_VA6zdbugcdmIPUnYwkX0M_JnPo4lfFqPsHzlyDXpR89VObWAYR8C8DE3NRusMGEYP4zYjk7C6VTAUDYb5N1sJwGbXXUg5MrLnr04_-AM5WT5M0o5fsSSa76S47s7h-Vg-nbRqCpLxD1Rx9zjEsG9BkMyQmGc0mwMPgTr1C4NcLyQyqZHv3TItTrDTxd1j7kECF5AqizS9VM_hknkdqbrLY3ReFvjw-OcaXjFGXOMRGge7MwK_kjyHsBXgHDRMJVmPSIAVDy-h_DC8UOfdYu5br3Xiet21taDkH4_GSDUv3Zb-X_PWqOCBgc_sWL2l8o9a0RAHsaGBA_5ldQA2yRHWzPcL2ChcN3Rgti4DCvmdnpD9OCOOyrSOyz68o42kxIfcfl1lnsyKAtt961ne_ms7uan5gdkpial2jcJtln-in1Y-KUHur-AyCXYnjLrOgtkjWmYD6FPNSSE0WbC1-P3cmM8lbBJ7uGd5EpXzouhXA1xeL1PV76iRcDXcv6o0EvWbo5cONpNbe0-w5EQGdOESh07181DTQf0vFySgvPyJbJQ3iejaRUESCvUTRZAJYZxwLx05T6m8PvVTL9NuxEeuZPUxHA5Yyjz4pvl9IaqYMX3LhHD7RPaEiTXUE__vyphk9tCSMOqt9RoWJwxM6mcYWsXwM_lFWol4SnJtu_opEXTB9fH0d2Rbo_SwPi04pycJAlI3Q4sVlALKgOiUjnXFpF5KLFVRq0Xf07ZtnAeb5bW0BJgq1SGfjuuvWpdI_Nq-WK1su339FIUqwb_BA9M4e4eezVBdkGHEPLcRP5fKVhxnpzFUrfOGGbtTm5hyjUnDwP8hUEuOH13F2mmROZl9QQimBxUks9pQP02U6Z0na4COa7W6uJ89XZMf2z1lW6dI8MBSGd-NJ4lE&opi=122715837
              - generic [ref=f10e59]: Why this ad?
        - generic [ref=f10e62]:
          - generic [ref=f10e63] [cursor=pointer]: Ad was inappropriate
          - generic [ref=f10e66] [cursor=pointer]: Ad covered content
          - generic [ref=f10e69] [cursor=pointer]: Not interested in this ad
          - generic [ref=f10e72] [cursor=pointer]: Seen this ad multiple times
        - generic [ref=f10e75]: Thanks. Feedback improves Google ads
        - generic [ref=f10e81]: Ad closed by
        - generic [ref=f10e94]:
          - generic [ref=f10e95] [cursor=pointer]
          - generic [ref=f10e99]:
            - generic [ref=f10e101]:
              - text: Personalize ads on this site
              - generic [ref=f10e103] [cursor=pointer]
            - link [ref=f10e105] [cursor=pointer]:
              - /url: https://support.google.com/ads/answer/10923348
              - generic [ref=f10e106]: Learn more
  - contentinfo [ref=e199]:
    - generic [ref=e200]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | const {test, expect} = require('@playwright/test');
  2  | 
  3  | test("Login Automation", async({page}) => {
  4  |         await page.goto("https://demoqa.com/automation-practice-form");
  5  |     
  6  |         console.log("login page opened");
  7  | 
> 8  |         await page.locator("#username").fill('tomsmith');
     |                                         ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  9  |         console.log("username entered");
  10 | 
  11 |         await page.locator("#password").fill("SuperSecretPassword!");  
  12 |         console.log("Password entered");
  13 | 
  14 |         await page.getByLabel('Male').check();
  15 |         console.log('Radio button selected');
  16 | 
  17 |         await page.locator("Mobile(10 Digits)").fill("1234567891");  
  18 |         console.log("Ph.no entered");
  19 | 
  20 |         await page.locator("Date of Birth").fill("11 11 2005");  
  21 |         console.log("DOB entered");
  22 | 
  23 |         await page.locator("Date of Birth").fill("11 11 2005");  
  24 |         console.log("DOB entered");
  25 | 
  26 |         
  27 |         await expect(page.locator('#flash'))
  28 |             .toContainText('You logged into a secure area!');
  29 |         console.log("Success Message Verified");
  30 | 
  31 |         await expect(page.locator('a[href="/logout"]')).toBeVisible();
  32 |         console.log("Logout button verified");
  33 | 
  34 |         console.log("Logout Automation completed Succesfully!");
  35 | 
  36 |         await page.waitForTimeout(10000);
  37 | });
```