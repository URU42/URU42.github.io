var Bu = (e) => {
  throw TypeError(e);
};
var bh = (e, t, n) => t.has(e) || Bu("Cannot " + n);
var Us = (e, t, n) => (bh(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Nu = (e, t, n) => t.has(e) ? Bu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
window.refineryModel = {
  RFCC: {
    nodes: {
      "E-1202": {
        name: "동력 회수 익스팬더 (Power Recovery Expander)",
        kind: "EX",
        x: 18.55,
        y: 9,
        group: "반응·재생 / 동력 회수",
        tags: [
          "VX-E-1202",
          "VY-E-1202",
          "TI-E-1202",
          "ZI-E-1202",
          "SI-E-1202",
          "PS-E-1202",
          "PD-E-1202",
          "LOT-E-1202"
        ],
        sensors: [
          {
            id: "VX-E-1202",
            name: "구동측 X축 상대 진동",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "VY-E-1202",
            name: "구동측 Y축 상대 진동",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "TI-E-1202",
            name: "저널 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "ZI-E-1202",
            name: "축방향 상대 위치",
            unit: "mm",
            type: "축방향 위치"
          },
          {
            id: "SI-E-1202",
            name: "축 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "PS-E-1202",
            name: "배기가스 입구 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PD-E-1202",
            name: "배기가스 출구 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "LOT-E-1202",
            name: "윤활유 공급 온도",
            unit: "DEG C",
            type: "온도"
          }
        ],
        workbook: "RFCC_E-1202.xlsx",
        unit_group_id: "UG-RFCC-02",
        unit_id: "UNIT-RFCC-03"
      },
      "B-1201": {
        name: "주 공기 블로워 (Main Air Blower)",
        kind: "BL",
        x: 25,
        y: 9,
        group: "반응·재생 / 촉매 재생",
        tags: [
          "VX-B-1201",
          "VY-B-1201",
          "TI-B-1201",
          "PS-B-1201",
          "PD-B-1201",
          "FI-B-1201",
          "SI-B-1201",
          "LOP-B-1201"
        ],
        sensors: [
          {
            id: "VX-B-1201",
            name: "구동측 X축 상대 진동",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "VY-B-1201",
            name: "구동측 Y축 상대 진동",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "TI-B-1201",
            name: "구동측 저널 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PS-B-1201",
            name: "입구 공기 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PD-B-1201",
            name: "토출 공기 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-B-1201",
            name: "표준 상태 공기 체적 유량",
            unit: "Nm3/h",
            type: "유량"
          },
          {
            id: "SI-B-1201",
            name: "축 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "LOP-B-1201",
            name: "윤활유 공급 압력",
            unit: "bar(g)",
            type: "압력"
          }
        ],
        workbook: "RFCC_B-1201.xlsx",
        unit_group_id: "UG-RFCC-02",
        unit_id: "UNIT-RFCC-02"
      },
      "T-1401": {
        name: "습가스 압축기 구동 스팀 터빈 (Wet Gas Compressor Driver Steam Turbine)",
        kind: "ST",
        x: 43,
        y: -14,
        group: "가스 압축·회수 / 습가스 압축 구동",
        tags: [
          "VX-T-1401",
          "VY-T-1401",
          "TI-T-1401",
          "SI-T-1401",
          "LOP-T-1401",
          "LOT-T-1401",
          "SP-T-1401",
          "STT-T-1401"
        ],
        sensors: [
          {
            id: "VX-T-1401",
            name: "구동측 X축 상대 진동",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "VY-T-1401",
            name: "구동측 Y축 상대 진동",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "TI-T-1401",
            name: "구동측 저널 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "SI-T-1401",
            name: "축 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "LOP-T-1401",
            name: "윤활유 공급 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "LOT-T-1401",
            name: "윤활유 공급 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "SP-T-1401",
            name: "입구 증기 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "STT-T-1401",
            name: "입구 증기 온도",
            unit: "degC",
            type: "온도"
          }
        ],
        workbook: "RFCC_T-1401.xlsx",
        unit_group_id: "UG-RFCC-04",
        unit_id: "UNIT-RFCC-06"
      },
      "P-1301A": {
        name: "슬러리 순환환류 펌프 (Slurry Pumparound Pump)",
        kind: "PM",
        x: 35,
        y: 9,
        group: "주분별 / 슬러리·LCO 순환·탑정 처리",
        tags: [
          "VI-P-1301A",
          "TI-P-1301A",
          "PS-P-1301A",
          "PD-P-1301A",
          "FI-P-1301A",
          "II-P-1301A"
        ],
        sensors: [
          {
            id: "VI-P-1301A",
            name: "펌프 구동측 케이싱 진동 속도 Overall RMS",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-P-1301A",
            name: "펌프 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PS-P-1301A",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PD-P-1301A",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P-1301A",
            name: "액체 체적 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P-1301A",
            name: "구동 모터 전류",
            unit: "A",
            type: "전류"
          }
        ],
        workbook: "RFCC_P-1301A.xlsx",
        unit_group_id: "UG-RFCC-03",
        unit_id: "UNIT-RFCC-04"
      },
      "P-1302A": {
        name: "LCO 순환환류 펌프 (LCO Pumparound Pump)",
        kind: "PM",
        x: 43,
        y: 9,
        group: "주분별 / 슬러리·LCO 순환·탑정 처리",
        tags: [
          "VI-P-1302A",
          "TI-P-1302A",
          "PS-P-1302A",
          "PD-P-1302A",
          "FI-P-1302A",
          "II-P-1302A"
        ],
        sensors: [
          {
            id: "VI-P-1302A",
            name: "펌프 구동측 케이싱 진동 속도 Overall RMS",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-P-1302A",
            name: "펌프 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PS-P-1302A",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PD-P-1302A",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P-1302A",
            name: "액체 체적 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P-1302A",
            name: "구동 모터 전류",
            unit: "A",
            type: "전류"
          }
        ],
        workbook: "RFCC_P-1302A.xlsx",
        unit_group_id: "UG-RFCC-03",
        unit_id: "UNIT-RFCC-04"
      },
      "P-1303A": {
        name: "탑정 환류 펌프 (Overhead Reflux Pump)",
        kind: "PM",
        x: 50,
        y: 9,
        group: "주분별 / 슬러리·LCO 순환·탑정 처리",
        tags: [
          "VI-P-1303A",
          "TI-P-1303A",
          "PS-P-1303A",
          "PD-P-1303A",
          "FI-P-1303A",
          "II-P-1303A",
          "PDI-P-1303A-STR",
          "PI-P-1303A-STR",
          "SI-P-1303A",
          "ZI-1303-FCV",
          "PD-P-1303A-D2"
        ],
        sensors: [
          {
            id: "VI-P-1303A",
            name: "펌프 구동측 케이싱 진동 속도 Overall RMS",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-P-1303A",
            name: "펌프 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PS-P-1303A",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PD-P-1303A",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P-1303A",
            name: "액체 체적 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P-1303A",
            name: "구동 모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-P-1303A-STR",
            name: "후속 펌프 흡입 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-P-1303A-STR",
            name: "후속 펌프 스트레이너 앞 흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "SI-P-1303A",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "ZI-1303-FCV",
            name: "제품 제어밸브 개도(위치 전송기)",
            unit: "%",
            type: "압력"
          },
          {
            id: "PD-P-1303A-D2",
            name: "토출 압력 이중화 전송기",
            unit: "bar(g)",
            type: "압력"
          }
        ],
        workbook: "RFCC_P-1303A.xlsx",
        unit_group_id: "UG-RFCC-03",
        unit_id: "UNIT-RFCC-04"
      },
      "P-1402A": {
        name: "흡수유 펌프 (Absorber Oil Pump)",
        kind: "PM",
        x: 60,
        y: -9,
        group: "가스 압축·회수 / 흡수·분별·안정화",
        tags: [
          "VI-P-1402A",
          "TI-P-1402A",
          "PS-P-1402A",
          "PD-P-1402A",
          "FI-P-1402A",
          "II-P-1402A"
        ],
        sensors: [
          {
            id: "VI-P-1402A",
            name: "펌프 구동측 케이싱 진동 속도 Overall RMS",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-P-1402A",
            name: "펌프 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PS-P-1402A",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PD-P-1402A",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P-1402A",
            name: "액체 체적 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P-1402A",
            name: "구동 모터 전류",
            unit: "A",
            type: "전류"
          }
        ],
        workbook: "RFCC_P-1402A.xlsx",
        unit_group_id: "UG-RFCC-04",
        unit_id: "UNIT-RFCC-07"
      },
      "P-1403A": {
        name: "가스 회수 환류 펌프 (Gas Recovery Reflux Pump)",
        kind: "PM",
        x: 68,
        y: -9,
        group: "가스 압축·회수 / 흡수·분별·안정화",
        tags: [
          "VI-P-1403A",
          "TI-P-1403A",
          "PS-P-1403A",
          "PD-P-1403A",
          "FI-P-1403A",
          "II-P-1403A"
        ],
        sensors: [
          {
            id: "VI-P-1403A",
            name: "펌프 구동측 케이싱 진동 속도 Overall RMS",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-P-1403A",
            name: "펌프 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PS-P-1403A",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PD-P-1403A",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P-1403A",
            name: "액체 체적 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P-1403A",
            name: "구동 모터 전류",
            unit: "A",
            type: "전류"
          }
        ],
        workbook: "RFCC_P-1403A.xlsx",
        unit_group_id: "UG-RFCC-04",
        unit_id: "UNIT-RFCC-07"
      },
      "P-1101A": {
        name: "원료 공급 펌프 (Feed Charge Pump)",
        kind: "PM",
        x: 9,
        y: 9,
        group: "원료 공급 / 원료 공급",
        tags: [
          "VI-P-1101A",
          "TI-P-1101A",
          "PS-P-1101A",
          "PD-P-1101A",
          "FI-P-1101A",
          "II-P-1101A",
          "PDI-P-1101A-STR",
          "PI-P-1101A-STR",
          "SI-P-1101A",
          "PD-P-1101A-D2",
          "FI-1101-HDR"
        ],
        sensors: [
          {
            id: "VI-P-1101A",
            name: "펌프 구동측 케이싱 진동 속도 Overall RMS",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-P-1101A",
            name: "펌프 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PS-P-1101A",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PD-P-1101A",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P-1101A",
            name: "액체 체적 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P-1101A",
            name: "구동 모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-P-1101A-STR",
            name: "흡입 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-P-1101A-STR",
            name: "스트레이너 앞 흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "SI-P-1101A",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "PD-P-1101A-D2",
            name: "토출 압력 이중화 전송기",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-1101-HDR",
            name: "병렬 입력 펌프 헤더 합계 유량",
            unit: "m3/h",
            type: "압력"
          }
        ],
        workbook: "RFCC_P-1101A.xlsx",
        unit_group_id: "UG-RFCC-01",
        unit_id: "UNIT-RFCC-01"
      },
      RX: {
        name: "반응기",
        kind: "vessel",
        x: 16,
        y: 18,
        group: "",
        tags: []
      },
      REG: {
        name: "촉매 재생기",
        kind: "vessel",
        x: 25,
        y: 18,
        group: "",
        tags: []
      },
      FR: {
        name: "주분별탑",
        kind: "tower",
        x: 40,
        y: 19,
        group: "",
        tags: []
      },
      "C-1401": {
        name: "습가스 압축기 (Wet Gas Compressor)",
        kind: "CC",
        x: 50,
        y: -14,
        group: "가스 압축·회수 / 습가스 압축",
        tags: [
          "VX-C-1401",
          "VY-C-1401",
          "TI-C-1401",
          "ZI-C-1401",
          "PS-C-1401",
          "PD-C-1401",
          "TS-C-1401",
          "TD-C-1401",
          "FI-C-1401",
          "SI-C-1401"
        ],
        sensors: [
          {
            id: "VX-C-1401",
            name: "구동측 X축 상대 진동",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "VY-C-1401",
            name: "구동측 Y축 상대 진동",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "TI-C-1401",
            name: "구동측 저널 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "ZI-C-1401",
            name: "축방향 상대 위치",
            unit: "mm",
            type: "축방향 위치"
          },
          {
            id: "PS-C-1401",
            name: "1단 흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PD-C-1401",
            name: "최종 토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "TS-C-1401",
            name: "1단 흡입 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TD-C-1401",
            name: "최종 토출 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "FI-C-1401",
            name: "흡입 가스 표준 상태 체적 유량",
            unit: "Nm3/h",
            type: "유량"
          },
          {
            id: "SI-C-1401",
            name: "축 회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        workbook: "RFCC_C-1401.xlsx",
        unit_group_id: "UG-RFCC-04",
        unit_id: "UNIT-RFCC-05"
      },
      GR: {
        name: "가스 회수 설비",
        kind: "vessel",
        x: 63,
        y: -19,
        group: "",
        tags: []
      },
      "P-1501A": {
        name: "LPG 이송 펌프 (LPG Transfer Pump)",
        kind: "PM",
        x: 60,
        y: 9,
        group: "제품 처리 / LPG·가솔린 처리",
        tags: [
          "VI-P-1501A",
          "TI-P-1501A",
          "PS-P-1501A",
          "PD-P-1501A",
          "FI-P-1501A",
          "II-P-1501A"
        ],
        sensors: [
          {
            id: "VI-P-1501A",
            name: "펌프 구동측 케이싱 진동 속도 Overall RMS",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-P-1501A",
            name: "펌프 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PS-P-1501A",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PD-P-1501A",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P-1501A",
            name: "액체 체적 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P-1501A",
            name: "구동 모터 전류",
            unit: "A",
            type: "전류"
          }
        ],
        workbook: "RFCC_P-1501A.xlsx",
        unit_group_id: "UG-RFCC-05",
        unit_id: "UNIT-RFCC-08"
      },
      "P-1502A": {
        name: "가솔린 이송 펌프 (Gasoline Transfer Pump)",
        kind: "PM",
        x: 68,
        y: 9,
        group: "제품 처리 / LPG·가솔린 처리",
        tags: [
          "VI-P-1502A",
          "TI-P-1502A",
          "PS-P-1502A",
          "PD-P-1502A",
          "FI-P-1502A",
          "II-P-1502A"
        ],
        sensors: [
          {
            id: "VI-P-1502A",
            name: "펌프 구동측 케이싱 진동 속도 Overall RMS",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-P-1502A",
            name: "펌프 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PS-P-1502A",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PD-P-1502A",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P-1502A",
            name: "액체 체적 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P-1502A",
            name: "구동 모터 전류",
            unit: "A",
            type: "전류"
          }
        ],
        workbook: "RFCC_P-1502A.xlsx",
        unit_group_id: "UG-RFCC-05",
        unit_id: "UNIT-RFCC-08"
      },
      "P-1101B": {
        name: "원료 공급 펌프 B (Feed Charge Pump B)",
        kind: "PM",
        x: 2,
        y: 9,
        group: "원료 공급 / 원료 공급",
        tags: [
          "VI-P-1101B",
          "TI-P-1101B",
          "PS-P-1101B",
          "PD-P-1101B",
          "FI-P-1101B",
          "II-P-1101B",
          "PDI-P-1101B-STR",
          "PI-P-1101B-STR",
          "SI-P-1101B",
          "PD-P-1101B-D2"
        ],
        sensors: [
          {
            id: "VI-P-1101B",
            name: "펌프 구동측 케이싱 진동 속도 Overall RMS",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-P-1101B",
            name: "펌프 구동측 베어링 온도",
            unit: "degC",
            type: "온도"
          },
          {
            id: "PS-P-1101B",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PD-P-1101B",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P-1101B",
            name: "액체 체적 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P-1101B",
            name: "구동 모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-P-1101B-STR",
            name: "흡입 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-P-1101B-STR",
            name: "스트레이너 앞 흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "SI-P-1101B",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "PD-P-1101B-D2",
            name: "토출 압력 이중화 전송기",
            unit: "bar(g)",
            type: "압력"
          }
        ],
        unit_group_id: "UG-RFCC-01",
        unit_id: "UNIT-RFCC-01"
      }
    },
    edges: [
      [
        "P-1101A",
        "RX",
        "",
        "process"
      ],
      [
        "RX",
        "FR",
        "",
        "process"
      ],
      [
        "FR",
        "C-1401",
        "",
        "process"
      ],
      [
        "C-1401",
        "GR",
        "",
        "process"
      ],
      [
        "GR",
        "P-1501A",
        "",
        "process"
      ],
      [
        "GR",
        "P-1502A",
        "",
        "process"
      ],
      [
        "RX",
        "REG",
        "",
        "utility"
      ],
      [
        "REG",
        "RX",
        "",
        "utility"
      ],
      [
        "E-1202",
        "B-1201",
        "축 구동",
        "drives"
      ],
      [
        "B-1201",
        "REG",
        "",
        "utility"
      ],
      [
        "T-1401",
        "C-1401",
        "축 구동",
        "drives"
      ],
      [
        "FR",
        "P-1301A",
        "",
        "process"
      ],
      [
        "P-1301A",
        "FR",
        "",
        "process"
      ],
      [
        "FR",
        "P-1302A",
        "",
        "process"
      ],
      [
        "P-1302A",
        "FR",
        "",
        "process"
      ],
      [
        "FR",
        "P-1303A",
        "",
        "process"
      ],
      [
        "P-1303A",
        "FR",
        "",
        "process"
      ],
      [
        "GR",
        "P-1402A",
        "",
        "process"
      ],
      [
        "P-1402A",
        "GR",
        "",
        "process"
      ],
      [
        "GR",
        "P-1403A",
        "",
        "process"
      ],
      [
        "P-1403A",
        "GR",
        "",
        "process"
      ],
      [
        "P-1101B",
        "RX",
        "",
        "process"
      ]
    ],
    flowMarkerBaseline: {
      0: 6,
      1: 10,
      2: 6,
      3: 7,
      4: 5,
      5: 6,
      11: 6,
      12: 5,
      13: 5,
      14: 5,
      15: 6,
      16: 8,
      17: 5,
      18: 5,
      19: 6,
      20: 6
    },
    relations: [
      [
        "P-1101A",
        "P-1101B",
        "parallel"
      ],
      [
        "E-1202",
        "B-1201",
        "drives"
      ],
      [
        "T-1401",
        "C-1401",
        "drives"
      ]
    ],
    unit_groups: [
      {
        id: "UG-RFCC-01",
        name: "원료 공급",
        units: [
          {
            id: "UNIT-RFCC-01",
            name: "원료 공급"
          }
        ]
      },
      {
        id: "UG-RFCC-02",
        name: "반응·재생",
        units: [
          {
            id: "UNIT-RFCC-02",
            name: "촉매 재생"
          },
          {
            id: "UNIT-RFCC-03",
            name: "동력 회수"
          }
        ]
      },
      {
        id: "UG-RFCC-03",
        name: "주분별",
        units: [
          {
            id: "UNIT-RFCC-04",
            name: "슬러리·LCO 순환·탑정 처리"
          }
        ]
      },
      {
        id: "UG-RFCC-04",
        name: "가스 압축·회수",
        units: [
          {
            id: "UNIT-RFCC-05",
            name: "습가스 압축"
          },
          {
            id: "UNIT-RFCC-06",
            name: "습가스 압축 구동"
          },
          {
            id: "UNIT-RFCC-07",
            name: "흡수·분별·안정화"
          }
        ]
      },
      {
        id: "UG-RFCC-05",
        name: "제품 처리",
        units: [
          {
            id: "UNIT-RFCC-08",
            name: "LPG·가솔린 처리"
          }
        ]
      }
    ]
  },
  CDU: {
    nodes: {
      "P-8102A": {
        name: "탈염 세정수 펌프 A (Desalter Wash Water Pump A)",
        kind: "PM",
        x: 13,
        y: -9,
        group: "원유 전처리 / U-812",
        tags: [
          "VI-8102A",
          "VI-8102B",
          "TI-8102A",
          "PI-8102B",
          "FI-8102A",
          "II-8102A"
        ],
        sensors: [
          {
            id: "VI-8102A",
            name: "펌프 구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-8102B",
            name: "펌프 반구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-8102A",
            name: "펌프 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-8102B",
            name: "펌프 토출 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "FI-8102A",
            name: "세정수 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-8102A",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          }
        ],
        workbook: "CDU_P-8102A.xlsx",
        unit_group_id: "UG-CDU-01",
        unit_id: "UNIT-CDU-02"
      },
      "F-8201": {
        name: "가열로 FD 팬 (Crude Heater FD Fan)",
        kind: "FN",
        x: 12,
        y: 26,
        group: "원유 가열 / U-821",
        tags: [
          "VI-8201A",
          "VI-8201B",
          "TI-8201A",
          "SI-8201A",
          "II-8201A",
          "FI-8201A",
          "PDI-8201A"
        ],
        sensors: [
          {
            id: "VI-8201A",
            name: "팬 구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-8201B",
            name: "팬 반구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-8201A",
            name: "팬 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "SI-8201A",
            name: "회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "II-8201A",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "FI-8201A",
            name: "연소 공기 유량",
            unit: "Nm3/h",
            type: "유량"
          },
          {
            id: "PDI-8201A",
            name: "팬 전후 차압",
            unit: "mmH2O",
            type: "차압"
          }
        ],
        workbook: "CDU_F-8201.xlsx",
        unit_group_id: "UG-CDU-02",
        unit_id: "UNIT-CDU-03"
      },
      "P-8301A": {
        name: "중간 순환환류 펌프 A (Middle Pumparound Pump A)",
        kind: "PM",
        x: 31,
        y: -9,
        group: "상압증류 / U-831",
        tags: [
          "VI-8301A",
          "VI-8301B",
          "TI-8301A",
          "FI-8301A",
          "PI-8301A",
          "PI-8301B",
          "TI-8301B"
        ],
        sensors: [
          {
            id: "VI-8301A",
            name: "펌프 구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-8301B",
            name: "펌프 반구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-8301A",
            name: "펌프 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "FI-8301A",
            name: "중간 순환환류 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "PI-8301A",
            name: "펌프 흡입 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "PI-8301B",
            name: "펌프 토출 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "TI-8301B",
            name: "인출 유체 온도",
            unit: "DEG C",
            type: "온도"
          }
        ],
        workbook: "CDU_P-8301A.xlsx",
        unit_group_id: "UG-CDU-03",
        unit_id: "UNIT-CDU-04"
      },
      "P-8302A": {
        name: "탑정 환류 펌프 A (Overhead Reflux Pump A)",
        kind: "PM",
        x: 49,
        y: -9,
        group: "상압증류 / U-832",
        tags: [
          "VI-8302A",
          "VI-8302B",
          "TI-8302A",
          "PI-8302A",
          "PI-8302B",
          "FI-8302A"
        ],
        sensors: [
          {
            id: "VI-8302A",
            name: "펌프 구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-8302B",
            name: "펌프 반구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-8302A",
            name: "펌프 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-8302A",
            name: "펌프 흡입 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "PI-8302B",
            name: "펌프 토출 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "FI-8302A",
            name: "탑정 환류 유량",
            unit: "m3/h",
            type: "유량"
          }
        ],
        workbook: "CDU_P-8302A.xlsx",
        unit_group_id: "UG-CDU-03",
        unit_id: "UNIT-CDU-05"
      },
      "P-8303A": {
        name: "상압탑 하부 펌프 A (Atmospheric Bottoms Pump A)",
        kind: "PM",
        x: 40,
        y: 9,
        group: "상압증류 / U-833",
        tags: [
          "VI-8303A",
          "VI-8303B",
          "TI-8303A",
          "TI-8303B",
          "PI-8303A",
          "PI-8303B",
          "FI-8303A"
        ],
        sensors: [
          {
            id: "VI-8303A",
            name: "펌프 구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-8303B",
            name: "펌프 반구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-8303A",
            name: "펌프 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-8303B",
            name: "흡입 유체 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-8303A",
            name: "펌프 흡입 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "PI-8303B",
            name: "펌프 토출 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "FI-8303A",
            name: "상압 잔사유 유량",
            unit: "m3/h",
            type: "유량"
          }
        ],
        workbook: "CDU_P-8303A.xlsx",
        unit_group_id: "UG-CDU-03",
        unit_id: "UNIT-CDU-06"
      },
      "P-8101A": {
        name: "원유 공급 펌프 A (Crude Charge Pump A)",
        kind: "PM",
        x: 5,
        y: -9,
        group: "원유 전처리 / U-811",
        tags: [
          "VI-8101A",
          "VI-8101B",
          "TI-8101A",
          "PI-8101A",
          "PI-8101B",
          "FI-8101A",
          "II-8101A",
          "PDI-8101A-STR",
          "PI-8101A-STR",
          "SI-8101A",
          "ZI-8101-FCV",
          "PI-8101B-D2",
          "FI-8101-HDR"
        ],
        sensors: [
          {
            id: "VI-8101A",
            name: "펌프 구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-8101B",
            name: "펌프 반구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-8101A",
            name: "펌프 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-8101A",
            name: "펌프 흡입 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "PI-8101B",
            name: "펌프 토출 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "FI-8101A",
            name: "원유 공급 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-8101A",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-8101A-STR",
            name: "흡입 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-8101A-STR",
            name: "스트레이너 앞 흡입 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "SI-8101A",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "ZI-8101-FCV",
            name: "원유 공급 제어밸브 개도(위치 전송기)",
            unit: "%",
            type: "압력"
          },
          {
            id: "PI-8101B-D2",
            name: "토출 압력 이중화 전송기",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "FI-8101-HDR",
            name: "병렬 입력 펌프 헤더 합계 유량",
            unit: "m3/h",
            type: "압력"
          }
        ],
        workbook: "CDU_P-8101A.xlsx",
        unit_group_id: "UG-CDU-01",
        unit_id: "UNIT-CDU-01"
      },
      DS: {
        name: "탈염기",
        kind: "vessel",
        x: 12,
        y: -18,
        group: "",
        tags: []
      },
      HT: {
        name: "원유 가열로",
        kind: "heater",
        x: 5,
        y: 26,
        group: "",
        tags: []
      },
      AT: {
        name: "상압증류탑",
        kind: "tower",
        x: 38,
        y: 19,
        group: "",
        tags: []
      },
      DR: {
        name: "탑정 드럼",
        kind: "vessel",
        x: 49,
        y: -18,
        group: "",
        tags: []
      },
      "P-8401A": {
        name: "경유 제품 이송 펌프 A (Diesel Product Transfer Pump A)",
        kind: "PM",
        x: 50,
        y: 9,
        group: "제품 회수 / U-841",
        tags: [
          "VI-8401A",
          "VI-8401B",
          "TI-8401A",
          "FI-8401A",
          "PI-8401B",
          "II-8401A",
          "PDI-8401A-STR",
          "PI-8401A-STR",
          "SI-8401A",
          "PI-8401B-D2"
        ],
        sensors: [
          {
            id: "VI-8401A",
            name: "펌프 구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-8401B",
            name: "펌프 반구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-8401A",
            name: "펌프 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "FI-8401A",
            name: "경유 제품 이송 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "PI-8401B",
            name: "펌프 토출 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "II-8401A",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-8401A-STR",
            name: "후속 펌프 흡입 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-8401A-STR",
            name: "후속 펌프 스트레이너 앞 흡입 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "SI-8401A",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "PI-8401B-D2",
            name: "토출 압력 이중화 전송기",
            unit: "kg/cm2(g)",
            type: "압력"
          }
        ],
        workbook: "CDU_P-8401A.xlsx",
        unit_group_id: "UG-CDU-04",
        unit_id: "UNIT-CDU-07"
      },
      HX: {
        kind: "exchanger",
        name: "원유 예열 열교환기",
        group: "",
        tags: [],
        x: 24,
        y: -18
      },
      "P-8101B": {
        name: "원유 공급 펌프 B (Crude Charge Pump B)",
        kind: "PM",
        x: 5,
        y: -24,
        group: "원유 전처리 / U-811",
        tags: [
          "VI-P8101B-A",
          "VI-P8101B-B",
          "TI-P8101B-A",
          "PI-P8101B-A",
          "PI-P8101B-B",
          "FI-P8101B-A",
          "II-P8101B-A",
          "PDI-8101B-STR",
          "PI-8101B-STR",
          "SI-8101B",
          "PI-P8101B-B-D2"
        ],
        sensors: [
          {
            id: "VI-P8101B-A",
            name: "펌프 구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-P8101B-B",
            name: "펌프 반구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-P8101B-A",
            name: "펌프 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-P8101B-A",
            name: "펌프 흡입 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "PI-P8101B-B",
            name: "펌프 토출 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "FI-P8101B-A",
            name: "원유 공급 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P8101B-A",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-8101B-STR",
            name: "흡입 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-8101B-STR",
            name: "스트레이너 앞 흡입 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "SI-8101B",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "PI-P8101B-B-D2",
            name: "토출 압력 이중화 전송기",
            unit: "kg/cm2(g)",
            type: "압력"
          }
        ],
        unit_group_id: "UG-CDU-01",
        unit_id: "UNIT-CDU-01"
      }
    },
    edges: [
      [
        "P-8101A",
        "DS",
        "",
        "process"
      ],
      [
        "DS",
        "HX",
        "저온측",
        "process"
      ],
      [
        "HX",
        "HT",
        "저온측",
        "process"
      ],
      [
        "HT",
        "AT",
        "",
        "process"
      ],
      [
        "AT",
        "P-8401A",
        "",
        "process"
      ],
      [
        "P-8102A",
        "DS",
        "",
        "utility"
      ],
      [
        "F-8201",
        "HT",
        "",
        "utility"
      ],
      [
        "AT",
        "DR",
        "",
        "process"
      ],
      [
        "DR",
        "P-8302A",
        "",
        "process"
      ],
      [
        "P-8302A",
        "AT",
        "",
        "process"
      ],
      [
        "AT",
        "P-8301A",
        "",
        "process"
      ],
      [
        "P-8301A",
        "HX",
        "고온측",
        "process"
      ],
      [
        "HX",
        "AT",
        "고온측",
        "process"
      ],
      [
        "AT",
        "P-8303A",
        "",
        "process"
      ],
      [
        "P-8101B",
        "DS",
        "",
        "process"
      ]
    ],
    flowMarkerBaseline: {
      0: 5,
      1: 8,
      2: 11,
      3: 12,
      4: 7,
      7: 7,
      8: 5,
      9: 7,
      10: 6,
      11: 8,
      12: 8,
      13: 7
    },
    relations: [
      [
        "P-8101A",
        "P-8101B",
        "parallel"
      ]
    ],
    unit_groups: [
      {
        id: "UG-CDU-01",
        name: "원유 전처리",
        units: [
          {
            id: "UNIT-CDU-01",
            name: "U-811"
          },
          {
            id: "UNIT-CDU-02",
            name: "U-812"
          }
        ]
      },
      {
        id: "UG-CDU-02",
        name: "원유 가열",
        units: [
          {
            id: "UNIT-CDU-03",
            name: "U-821"
          }
        ]
      },
      {
        id: "UG-CDU-03",
        name: "상압증류",
        units: [
          {
            id: "UNIT-CDU-04",
            name: "U-831"
          },
          {
            id: "UNIT-CDU-05",
            name: "U-832"
          },
          {
            id: "UNIT-CDU-06",
            name: "U-833"
          }
        ]
      },
      {
        id: "UG-CDU-04",
        name: "제품 회수",
        units: [
          {
            id: "UNIT-CDU-07",
            name: "U-841"
          }
        ]
      }
    ]
  },
  RHDS: {
    nodes: {
      "C-3102": {
        name: "보충 수소 압축기 (Make-up Hydrogen Compressor)",
        kind: "RC",
        x: 10,
        y: -13,
        group: "수소 공급 / 보충 수소 압축",
        tags: [
          "VI-A-C3102",
          "TI-B-C3102",
          "PI-S-C3102",
          "PI-D-C3102",
          "PI-I-C3102",
          "TI-S-C3102",
          "TI-D-C3102",
          "FI-C3102",
          "SI-C3102"
        ],
        sensors: [
          {
            id: "VI-A-C3102",
            name: "프레임 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-C3102",
            name: "프레임 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-S-C3102",
            name: "첫 단 흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-D-C3102",
            name: "최종 단 토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-I-C3102",
            name: "1단 토출(단간) 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "TI-S-C3102",
            name: "첫 단 흡입 가스 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-D-C3102",
            name: "최종 단 토출 가스 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "FI-C3102",
            name: "보충 수소 표준 유량",
            unit: "Nm3/h",
            type: "유량"
          },
          {
            id: "SI-C3102",
            name: "크랭크축 회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        workbook: "RHDS_C-3102.xlsx",
        unit_group_id: "UG-RHDS-02",
        unit_id: "UNIT-RHDS-02"
      },
      "F-3101": {
        name: "가열로 FD 팬 (FD Fan)",
        kind: "FN",
        x: 12,
        y: 27,
        group: "반응 가열 / 연소공기 공급",
        tags: [
          "VI-A-F3101",
          "TI-B-F3101",
          "SI-F3101",
          "II-F3101",
          "FI-F3101",
          "PDI-F3101"
        ],
        sensors: [
          {
            id: "VI-A-F3101",
            name: "팬 구동측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-F3101",
            name: "팬 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "SI-F3101",
            name: "팬 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "II-F3101",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "FI-F3101",
            name: "연소공기 실제 체적 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "PDI-F3101",
            name: "팬 입출구 차압",
            unit: "Pa",
            type: "차압"
          }
        ],
        workbook: "RHDS_F-3101.xlsx",
        unit_group_id: "UG-RHDS-04",
        unit_id: "UNIT-RHDS-04"
      },
      "C-3101": {
        name: "순환가스 압축기 (Recycle Gas Compressor)",
        kind: "CC",
        x: 39,
        y: -11,
        group: "수첨탈황 반응 / 수소 순환",
        tags: [
          "XI-X-C3101",
          "TI-B-C3101",
          "ZI-C3101",
          "PI-S-C3101",
          "PI-D-C3101",
          "TI-S-C3101",
          "TI-D-C3101",
          "FI-C3101",
          "SI-C3101",
          "PI-LO-C3101",
          "TI-LO-C3101"
        ],
        sensors: [
          {
            id: "XI-X-C3101",
            name: "구동측 X방향 축 상대 진동",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "TI-B-C3101",
            name: "저널 베어링 금속 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "ZI-C3101",
            name: "축방향 위치·기준점 대비",
            unit: "mm",
            type: "축방향 위치"
          },
          {
            id: "PI-S-C3101",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-D-C3101",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "TI-S-C3101",
            name: "흡입 가스 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-D-C3101",
            name: "토출 가스 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "FI-C3101",
            name: "순환가스 표준 유량",
            unit: "Nm3/h",
            type: "유량"
          },
          {
            id: "SI-C3101",
            name: "압축기 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "PI-LO-C3101",
            name: "윤활유 헤더 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "TI-LO-C3101",
            name: "윤활유 공급 온도",
            unit: "DEG C",
            type: "온도"
          }
        ],
        workbook: "RHDS_C-3101.xlsx",
        unit_group_id: "UG-RHDS-03",
        unit_id: "UNIT-RHDS-03"
      },
      "P-3102": {
        name: "고온 잔사유 이송 펌프 (Hot Residue Pump)",
        kind: "PM",
        x: 51,
        y: 9,
        group: "고온 유체 처리 / 잔사유 이송",
        tags: [
          "VI-A-P3102",
          "TI-B-P3102",
          "TI-F-P3102",
          "PI-S-P3102",
          "PI-D-P3102",
          "FI-P3102",
          "II-P3102",
          "PDI-P3102-STR",
          "PI-P3102-STR",
          "SI-P3102",
          "ZI-3102-FCV",
          "PI-D-P3102-D2"
        ],
        sensors: [
          {
            id: "VI-A-P3102",
            name: "구동측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-P3102",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-F-P3102",
            name: "흡입 유체 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-S-P3102",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-D-P3102",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P3102",
            name: "잔사유 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P3102",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-P3102-STR",
            name: "후속 펌프 흡입 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-P3102-STR",
            name: "후속 펌프 스트레이너 앞 흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "SI-P3102",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "ZI-3102-FCV",
            name: "제품 제어밸브 개도(위치 전송기)",
            unit: "%",
            type: "압력"
          },
          {
            id: "PI-D-P3102-D2",
            name: "토출 압력 이중화 전송기",
            unit: "bar(g)",
            type: "압력"
          }
        ],
        workbook: "RHDS_P-3102.xlsx",
        unit_group_id: "UG-RHDS-05",
        unit_id: "UNIT-RHDS-05"
      },
      "P-3103": {
        name: "분별탑 환류 펌프 (Fractionator Reflux Pump)",
        kind: "PM",
        x: 60,
        y: 9,
        group: "생성물 분별 / 환류·순환",
        tags: [
          "VI-A-P3103",
          "TI-B-P3103",
          "PI-S-P3103",
          "PI-D-P3103",
          "FI-P3103"
        ],
        sensors: [
          {
            id: "VI-A-P3103",
            name: "구동측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-P3103",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-S-P3103",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-D-P3103",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P3103",
            name: "환류액 유량",
            unit: "m3/h",
            type: "유량"
          }
        ],
        workbook: "RHDS_P-3103.xlsx",
        unit_group_id: "UG-RHDS-06",
        unit_id: "UNIT-RHDS-06"
      },
      "P-3101": {
        name: "고압 원료 공급 펌프 (High Pressure Feed Pump)",
        kind: "PM",
        x: 8,
        y: 9,
        group: "원료 공급 / 잔사유 가압·공급",
        tags: [
          "VI-A-P3101",
          "TI-B-P3101",
          "PI-S-P3101",
          "PI-D-P3101",
          "FI-P3101",
          "II-P3101",
          "PDI-P3101-STR",
          "PI-P3101-STR",
          "SI-P3101",
          "PI-D-P3101-D2"
        ],
        sensors: [
          {
            id: "VI-A-P3101",
            name: "구동측 수평 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-P3101",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-S-P3101",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-D-P3101",
            name: "1단 토출 압력 (2단으로 가는 중간 압력)",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P3101",
            name: "원료 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P3101",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-P3101-STR",
            name: "흡입 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-P3101-STR",
            name: "스트레이너 앞 흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "SI-P3101",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "PI-D-P3101-D2",
            name: "토출 압력 이중화 전송기",
            unit: "bar(g)",
            type: "압력"
          }
        ],
        workbook: "RHDS_P-3101.xlsx",
        unit_group_id: "UG-RHDS-01",
        unit_id: "UNIT-RHDS-01"
      },
      MX: {
        name: "원료·수소 혼합기",
        kind: "box",
        x: 16,
        y: 16,
        group: "",
        tags: []
      },
      HT: {
        name: "가열로",
        kind: "heater",
        x: 5,
        y: 27,
        group: "",
        tags: []
      },
      RX: {
        name: "수첨탈황 반응기",
        kind: "vessel",
        x: 38,
        y: 18,
        group: "",
        tags: []
      },
      SP: {
        name: "고압 분리기",
        kind: "vessel",
        x: 46,
        y: -18,
        group: "",
        tags: []
      },
      FR: {
        name: "제품 분별탑",
        kind: "tower",
        x: 59,
        y: 17,
        group: "",
        tags: []
      },
      HX: {
        kind: "exchanger",
        name: "원료·반응 유출물 열교환기",
        group: "",
        tags: [],
        x: 26,
        y: 18
      },
      "M-3102": {
        name: "보충 수소 압축기 구동 모터 (Make-up Hydrogen Compressor Motor)",
        kind: "MT",
        x: 4,
        y: -13,
        group: "수소 계통 / 압축기 축 구동",
        tags: [
          "VI-A-M3102",
          "TI-B-M3102",
          "II-M3102",
          "SI-M3102"
        ],
        sensors: [
          {
            id: "VI-A-M3102",
            name: "구동측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-M3102",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "II-M3102",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "SI-M3102",
            name: "모터 회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        unit_group_id: "UG-RHDS-02",
        unit_id: "UNIT-RHDS-02"
      },
      "M-3101": {
        name: "순환가스 압축기 구동 VFD 모터 (Recycle Gas Compressor VFD Motor)",
        kind: "MT",
        x: 27,
        y: -11,
        group: "수소 계통 / 압축기 축 구동",
        tags: [
          "VI-A-M3101",
          "TI-B-M3101",
          "II-M3101",
          "SI-M3101"
        ],
        sensors: [
          {
            id: "VI-A-M3101",
            name: "구동측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-M3101",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "II-M3101",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "SI-M3101",
            name: "모터 회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        unit_group_id: "UG-RHDS-03",
        unit_id: "UNIT-RHDS-03"
      },
      "GB-3101": {
        name: "순환가스 압축기 증속 기어박스 (Recycle Gas Compressor Gearbox)",
        kind: "GB",
        x: 33,
        y: -11,
        group: "수소 계통 / 압축기 축 구동",
        tags: [
          "VI-O-GB3101",
          "VI-I-GB3101",
          "TI-B-GB3101",
          "TI-LO-GB3101",
          "PI-LO-GB3101",
          "SI-GB3101"
        ],
        sensors: [
          {
            id: "VI-O-GB3101",
            name: "출력축(고속)측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-I-GB3101",
            name: "입력축(저속)측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-GB3101",
            name: "출력축 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-LO-GB3101",
            name: "윤활유 공급 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-LO-GB3101",
            name: "윤활유 공급 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "SI-GB3101",
            name: "출력축 회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        unit_group_id: "UG-RHDS-03",
        unit_id: "UNIT-RHDS-03"
      },
      "P-3101-S2": {
        name: "고압 원료 공급 펌프 2단 (High Pressure Feed Pump Stage 2)",
        kind: "PM",
        x: 14,
        y: 9,
        group: "원료 공급 / 잔사유 가압·공급",
        tags: [
          "VI-A-P3101S2",
          "TI-B-P3101S2",
          "PI-S-P3101S2",
          "PI-D-P3101S2",
          "FI-P3101S2",
          "II-P3101S2",
          "PDI-P3101S2-STR",
          "PI-P3101S2-STR",
          "SI-P3101S2",
          "PI-D-P3101S2-D2"
        ],
        sensors: [
          {
            id: "VI-A-P3101S2",
            name: "구동측 수평 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-P3101S2",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-S-P3101S2",
            name: "2단 흡입 압력 (중간 압력)",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-D-P3101S2",
            name: "2단 최종 토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P3101S2",
            name: "원료 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P3101S2",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-P3101S2-STR",
            name: "단간(1단 출구 → 2단 흡입) 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-P3101S2-STR",
            name: "스트레이너 앞 단간(1단 출구 → 2단 흡입) 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "SI-P3101S2",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "PI-D-P3101S2-D2",
            name: "토출 압력 이중화 전송기",
            unit: "bar(g)",
            type: "압력"
          }
        ],
        unit_group_id: "UG-RHDS-01",
        unit_id: "UNIT-RHDS-01"
      }
    },
    edges: [
      [
        "P-3101-S2",
        "MX",
        "",
        "process"
      ],
      [
        "MX",
        "HX",
        "저온측",
        "process"
      ],
      [
        "HX",
        "HT",
        "저온측",
        "process"
      ],
      [
        "HT",
        "RX",
        "",
        "process"
      ],
      [
        "RX",
        "HX",
        "고온측",
        "process"
      ],
      [
        "HX",
        "SP",
        "고온측",
        "process"
      ],
      [
        "SP",
        "FR",
        "",
        "process"
      ],
      [
        "C-3102",
        "MX",
        "",
        "utility"
      ],
      [
        "SP",
        "C-3101",
        "",
        "utility"
      ],
      [
        "C-3101",
        "MX",
        "",
        "utility"
      ],
      [
        "F-3101",
        "HT",
        "",
        "utility"
      ],
      [
        "FR",
        "P-3102",
        "",
        "process"
      ],
      [
        "FR",
        "P-3103",
        "",
        "process"
      ],
      [
        "P-3103",
        "FR",
        "",
        "process"
      ],
      [
        "C-3102",
        "C-3101",
        "보충 수소",
        "utility"
      ],
      [
        "M-3102",
        "C-3102",
        "축 구동",
        "drives"
      ],
      [
        "M-3101",
        "GB-3101",
        "축 구동",
        "drives"
      ],
      [
        "GB-3101",
        "C-3101",
        "축 구동",
        "drives"
      ],
      [
        "P-3101",
        "P-3101-S2",
        "",
        "process"
      ]
    ],
    flowMarkerBaseline: {
      0: 6,
      1: 8,
      2: 13,
      3: 12,
      4: 8,
      5: 9,
      6: 7,
      11: 5,
      12: 4,
      13: 6
    },
    relations: [
      [
        "P-3101",
        "P-3101-S2",
        "series"
      ],
      [
        "M-3102",
        "C-3102",
        "drives"
      ],
      [
        "M-3101",
        "GB-3101",
        "drives"
      ],
      [
        "GB-3101",
        "C-3101",
        "drives"
      ]
    ],
    unit_groups: [
      {
        id: "UG-RHDS-01",
        name: "원료 공급",
        units: [
          {
            id: "UNIT-RHDS-01",
            name: "잔사유 가압·공급"
          }
        ]
      },
      {
        id: "UG-RHDS-02",
        name: "수소 공급",
        units: [
          {
            id: "UNIT-RHDS-02",
            name: "보충 수소 압축"
          }
        ]
      },
      {
        id: "UG-RHDS-03",
        name: "수첨탈황 반응",
        units: [
          {
            id: "UNIT-RHDS-03",
            name: "수소 순환"
          }
        ]
      },
      {
        id: "UG-RHDS-04",
        name: "반응 가열",
        units: [
          {
            id: "UNIT-RHDS-04",
            name: "연소공기 공급"
          }
        ]
      },
      {
        id: "UG-RHDS-05",
        name: "고온 유체 처리",
        units: [
          {
            id: "UNIT-RHDS-05",
            name: "잔사유 이송"
          }
        ]
      },
      {
        id: "UG-RHDS-06",
        name: "생성물 분별",
        units: [
          {
            id: "UNIT-RHDS-06",
            name: "환류·순환"
          }
        ]
      }
    ]
  },
  VRDS: {
    nodes: {
      "C-4102": {
        name: "보충 수소 압축기 (Make-up Hydrogen Compressor)",
        kind: "RC",
        x: 10,
        y: -13,
        group: "수소 공급 / 보충 수소 압축",
        tags: [
          "VI-A-C4102",
          "TI-B-C4102",
          "PI-S-C4102",
          "PI-D-C4102",
          "PI-I-C4102",
          "TI-S-C4102",
          "TI-D-C4102",
          "FI-C4102",
          "SI-C4102"
        ],
        sensors: [
          {
            id: "VI-A-C4102",
            name: "프레임 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-C4102",
            name: "프레임 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-S-C4102",
            name: "첫 단 흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-D-C4102",
            name: "최종 단 토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-I-C4102",
            name: "1단 토출(단간) 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "TI-S-C4102",
            name: "첫 단 흡입 가스 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-D-C4102",
            name: "최종 단 토출 가스 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "FI-C4102",
            name: "보충 수소 표준 유량",
            unit: "Nm3/h",
            type: "유량"
          },
          {
            id: "SI-C4102",
            name: "크랭크축 회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        workbook: "VRDS_C-4102.xlsx",
        unit_group_id: "UG-VRDS-02",
        unit_id: "UNIT-VRDS-02"
      },
      "F-4101": {
        name: "가열로 FD 팬 (FD Fan)",
        kind: "FN",
        x: 12,
        y: 27,
        group: "반응 가열 / 연소공기 공급",
        tags: [
          "VI-A-F4101",
          "TI-B-F4101",
          "SI-F4101",
          "II-F4101",
          "FI-F4101",
          "PDI-F4101"
        ],
        sensors: [
          {
            id: "VI-A-F4101",
            name: "팬 구동측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-F4101",
            name: "팬 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "SI-F4101",
            name: "팬 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "II-F4101",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "FI-F4101",
            name: "연소공기 실제 체적 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "PDI-F4101",
            name: "팬 입출구 차압",
            unit: "Pa",
            type: "차압"
          }
        ],
        workbook: "VRDS_F-4101.xlsx",
        unit_group_id: "UG-VRDS-04",
        unit_id: "UNIT-VRDS-04"
      },
      "C-4101": {
        name: "순환가스 압축기 (Recycle Gas Compressor)",
        kind: "CC",
        x: 39,
        y: -11,
        group: "수첨탈황 반응 / 수소 순환",
        tags: [
          "XI-X-C4101",
          "TI-B-C4101",
          "ZI-C4101",
          "PI-S-C4101",
          "PI-D-C4101",
          "TI-S-C4101",
          "TI-D-C4101",
          "FI-C4101",
          "SI-C4101",
          "PI-LO-C4101",
          "TI-LO-C4101"
        ],
        sensors: [
          {
            id: "XI-X-C4101",
            name: "구동측 X방향 축 상대 진동",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "TI-B-C4101",
            name: "저널 베어링 금속 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "ZI-C4101",
            name: "축방향 위치·기준점 대비",
            unit: "mm",
            type: "축방향 위치"
          },
          {
            id: "PI-S-C4101",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-D-C4101",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "TI-S-C4101",
            name: "흡입 가스 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-D-C4101",
            name: "토출 가스 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "FI-C4101",
            name: "순환가스 표준 유량",
            unit: "Nm3/h",
            type: "유량"
          },
          {
            id: "SI-C4101",
            name: "압축기 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "PI-LO-C4101",
            name: "윤활유 헤더 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "TI-LO-C4101",
            name: "윤활유 공급 온도",
            unit: "DEG C",
            type: "온도"
          }
        ],
        workbook: "VRDS_C-4101.xlsx",
        unit_group_id: "UG-VRDS-03",
        unit_id: "UNIT-VRDS-03"
      },
      "P-4102": {
        name: "고온 잔사유 이송 펌프 (Hot Residue Pump)",
        kind: "PM",
        x: 51,
        y: 9,
        group: "고온 유체 처리 / 잔사유 이송",
        tags: [
          "VI-A-P4102",
          "TI-B-P4102",
          "TI-F-P4102",
          "PI-S-P4102",
          "PI-D-P4102",
          "FI-P4102",
          "II-P4102",
          "PDI-P4102-STR",
          "PI-P4102-STR",
          "SI-P4102",
          "ZI-4102-FCV",
          "PI-D-P4102-D2"
        ],
        sensors: [
          {
            id: "VI-A-P4102",
            name: "구동측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-P4102",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-F-P4102",
            name: "흡입 유체 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-S-P4102",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-D-P4102",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P4102",
            name: "잔사유 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P4102",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-P4102-STR",
            name: "후속 펌프 흡입 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-P4102-STR",
            name: "후속 펌프 스트레이너 앞 흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "SI-P4102",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "ZI-4102-FCV",
            name: "제품 제어밸브 개도(위치 전송기)",
            unit: "%",
            type: "압력"
          },
          {
            id: "PI-D-P4102-D2",
            name: "토출 압력 이중화 전송기",
            unit: "bar(g)",
            type: "압력"
          }
        ],
        workbook: "VRDS_P-4102.xlsx",
        unit_group_id: "UG-VRDS-05",
        unit_id: "UNIT-VRDS-05"
      },
      "P-4103": {
        name: "분별탑 환류 펌프 (Fractionator Reflux Pump)",
        kind: "PM",
        x: 60,
        y: 9,
        group: "생성물 분별 / 환류·순환",
        tags: [
          "VI-A-P4103",
          "TI-B-P4103",
          "PI-S-P4103",
          "PI-D-P4103",
          "FI-P4103"
        ],
        sensors: [
          {
            id: "VI-A-P4103",
            name: "구동측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-P4103",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-S-P4103",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-D-P4103",
            name: "토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P4103",
            name: "환류액 유량",
            unit: "m3/h",
            type: "유량"
          }
        ],
        workbook: "VRDS_P-4103.xlsx",
        unit_group_id: "UG-VRDS-06",
        unit_id: "UNIT-VRDS-06"
      },
      "P-4101": {
        name: "고압 원료 공급 펌프 (High Pressure Feed Pump)",
        kind: "PM",
        x: 8,
        y: 9,
        group: "원료 공급 / 잔사유 가압·공급",
        tags: [
          "VI-A-P4101",
          "TI-B-P4101",
          "PI-S-P4101",
          "PI-D-P4101",
          "FI-P4101",
          "II-P4101",
          "PDI-P4101-STR",
          "PI-P4101-STR",
          "SI-P4101",
          "PI-D-P4101-D2"
        ],
        sensors: [
          {
            id: "VI-A-P4101",
            name: "구동측 수평 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-P4101",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-S-P4101",
            name: "흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-D-P4101",
            name: "1단 토출 압력 (2단으로 가는 중간 압력)",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P4101",
            name: "원료 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P4101",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-P4101-STR",
            name: "흡입 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-P4101-STR",
            name: "스트레이너 앞 흡입 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "SI-P4101",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "PI-D-P4101-D2",
            name: "토출 압력 이중화 전송기",
            unit: "bar(g)",
            type: "압력"
          }
        ],
        workbook: "VRDS_P-4101.xlsx",
        unit_group_id: "UG-VRDS-01",
        unit_id: "UNIT-VRDS-01"
      },
      MX: {
        name: "원료·수소 혼합기",
        kind: "box",
        x: 16,
        y: 16,
        group: "",
        tags: []
      },
      HT: {
        name: "가열로",
        kind: "heater",
        x: 5,
        y: 27,
        group: "",
        tags: []
      },
      RX: {
        name: "수첨탈황 반응기",
        kind: "vessel",
        x: 38,
        y: 18,
        group: "",
        tags: []
      },
      SP: {
        name: "고압 분리기",
        kind: "vessel",
        x: 46,
        y: -18,
        group: "",
        tags: []
      },
      FR: {
        name: "제품 분별탑",
        kind: "tower",
        x: 59,
        y: 17,
        group: "",
        tags: []
      },
      HX: {
        kind: "exchanger",
        name: "원료·반응 유출물 열교환기",
        group: "",
        tags: [],
        x: 26,
        y: 18
      },
      "M-4102": {
        name: "보충 수소 압축기 구동 모터 (Make-up Hydrogen Compressor Motor)",
        kind: "MT",
        x: 4,
        y: -13,
        group: "수소 계통 / 압축기 축 구동",
        tags: [
          "VI-A-M4102",
          "TI-B-M4102",
          "II-M4102",
          "SI-M4102"
        ],
        sensors: [
          {
            id: "VI-A-M4102",
            name: "구동측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-M4102",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "II-M4102",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "SI-M4102",
            name: "모터 회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        unit_group_id: "UG-VRDS-02",
        unit_id: "UNIT-VRDS-02"
      },
      "P-4101-S2": {
        name: "고압 원료 공급 펌프 2단 (High Pressure Feed Pump Stage 2)",
        kind: "PM",
        x: 14,
        y: 9,
        group: "원료 공급 / 잔사유 가압·공급",
        tags: [
          "VI-A-P4101S2",
          "TI-B-P4101S2",
          "PI-S-P4101S2",
          "PI-D-P4101S2",
          "FI-P4101S2",
          "II-P4101S2",
          "PDI-P4101S2-STR",
          "PI-P4101S2-STR",
          "SI-P4101S2",
          "PI-D-P4101S2-D2"
        ],
        sensors: [
          {
            id: "VI-A-P4101S2",
            name: "구동측 수평 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-P4101S2",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-S-P4101S2",
            name: "2단 흡입 압력 (중간 압력)",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "PI-D-P4101S2",
            name: "2단 최종 토출 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "FI-P4101S2",
            name: "원료 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-P4101S2",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-P4101S2-STR",
            name: "단간(1단 출구 → 2단 흡입) 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-P4101S2-STR",
            name: "스트레이너 앞 단간(1단 출구 → 2단 흡입) 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "SI-P4101S2",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "PI-D-P4101S2-D2",
            name: "토출 압력 이중화 전송기",
            unit: "bar(g)",
            type: "압력"
          }
        ],
        unit_group_id: "UG-VRDS-01",
        unit_id: "UNIT-VRDS-01"
      },
      "M-4101": {
        name: "순환가스 압축기 구동 VFD 모터 (Recycle Gas Compressor VFD Motor)",
        kind: "MT",
        x: 27,
        y: -11,
        group: "수소 계통 / 압축기 축 구동",
        tags: [
          "VI-A-M4101",
          "TI-B-M4101",
          "II-M4101",
          "SI-M4101"
        ],
        sensors: [
          {
            id: "VI-A-M4101",
            name: "구동측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-M4101",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "II-M4101",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "SI-M4101",
            name: "모터 회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        unit_group_id: "UG-VRDS-03",
        unit_id: "UNIT-VRDS-03"
      },
      "GB-4101": {
        name: "순환가스 압축기 증속 기어박스 (Recycle Gas Compressor Gearbox)",
        kind: "GB",
        x: 33,
        y: -11,
        group: "수소 계통 / 압축기 축 구동",
        tags: [
          "VI-O-GB4101",
          "VI-I-GB4101",
          "TI-B-GB4101",
          "TI-LO-GB4101",
          "PI-LO-GB4101",
          "SI-GB4101"
        ],
        sensors: [
          {
            id: "VI-O-GB4101",
            name: "출력축(고속)측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-I-GB4101",
            name: "입력축(저속)측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-GB4101",
            name: "출력축 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-LO-GB4101",
            name: "윤활유 공급 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-LO-GB4101",
            name: "윤활유 공급 압력",
            unit: "bar(g)",
            type: "압력"
          },
          {
            id: "SI-GB4101",
            name: "출력축 회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        unit_group_id: "UG-VRDS-03",
        unit_id: "UNIT-VRDS-03"
      }
    },
    edges: [
      [
        "P-4101-S2",
        "MX",
        "",
        "process"
      ],
      [
        "MX",
        "HX",
        "저온측",
        "process"
      ],
      [
        "HX",
        "HT",
        "저온측",
        "process"
      ],
      [
        "HT",
        "RX",
        "",
        "process"
      ],
      [
        "RX",
        "HX",
        "고온측",
        "process"
      ],
      [
        "HX",
        "SP",
        "고온측",
        "process"
      ],
      [
        "SP",
        "FR",
        "",
        "process"
      ],
      [
        "C-4102",
        "MX",
        "",
        "utility"
      ],
      [
        "SP",
        "C-4101",
        "",
        "utility"
      ],
      [
        "C-4101",
        "MX",
        "",
        "utility"
      ],
      [
        "F-4101",
        "HT",
        "",
        "utility"
      ],
      [
        "FR",
        "P-4102",
        "",
        "process"
      ],
      [
        "FR",
        "P-4103",
        "",
        "process"
      ],
      [
        "P-4103",
        "FR",
        "",
        "process"
      ],
      [
        "C-4102",
        "C-4101",
        "보충 수소",
        "utility"
      ],
      [
        "M-4102",
        "C-4102",
        "축 구동",
        "drives"
      ],
      [
        "P-4101",
        "P-4101-S2",
        "",
        "process"
      ],
      [
        "M-4101",
        "GB-4101",
        "축 구동",
        "drives"
      ],
      [
        "GB-4101",
        "C-4101",
        "축 구동",
        "drives"
      ]
    ],
    flowMarkerBaseline: {
      0: 6,
      1: 8,
      2: 13,
      3: 12,
      4: 8,
      5: 9,
      6: 7,
      11: 5,
      12: 4,
      13: 6
    },
    relations: [
      [
        "P-4101",
        "P-4101-S2",
        "series"
      ],
      [
        "M-4102",
        "C-4102",
        "drives"
      ],
      [
        "M-4101",
        "GB-4101",
        "drives"
      ],
      [
        "GB-4101",
        "C-4101",
        "drives"
      ]
    ],
    unit_groups: [
      {
        id: "UG-VRDS-01",
        name: "원료 공급",
        units: [
          {
            id: "UNIT-VRDS-01",
            name: "잔사유 가압·공급"
          }
        ]
      },
      {
        id: "UG-VRDS-02",
        name: "수소 공급",
        units: [
          {
            id: "UNIT-VRDS-02",
            name: "보충 수소 압축"
          }
        ]
      },
      {
        id: "UG-VRDS-03",
        name: "수첨탈황 반응",
        units: [
          {
            id: "UNIT-VRDS-03",
            name: "수소 순환"
          }
        ]
      },
      {
        id: "UG-VRDS-04",
        name: "반응 가열",
        units: [
          {
            id: "UNIT-VRDS-04",
            name: "연소공기 공급"
          }
        ]
      },
      {
        id: "UG-VRDS-05",
        name: "고온 유체 처리",
        units: [
          {
            id: "UNIT-VRDS-05",
            name: "잔사유 이송"
          }
        ]
      },
      {
        id: "UG-VRDS-06",
        name: "생성물 분별",
        units: [
          {
            id: "UNIT-VRDS-06",
            name: "환류·순환"
          }
        ]
      }
    ]
  },
  HOU: {
    nodes: {
      FEED: {
        name: "Heavy hydrocarbon feed",
        kind: "terminal",
        x: 0,
        y: 11,
        group: "",
        tags: []
      },
      MIX: {
        name: "Feed + H2 mixer",
        kind: "box",
        x: 18,
        y: 14,
        group: "",
        tags: []
      },
      FURN: {
        name: "Charge heater",
        kind: "heater",
        x: 4,
        y: 29,
        group: "",
        tags: []
      },
      REACT: {
        name: "Hydrocracking reactor",
        kind: "vessel",
        x: 36,
        y: 19,
        group: "",
        tags: []
      },
      SEP: {
        name: "High-pressure separator",
        kind: "vessel",
        x: 47,
        y: -17,
        group: "",
        tags: []
      },
      STRIP: {
        name: "Product stripper",
        kind: "tower",
        x: 54,
        y: 17,
        group: "",
        tags: []
      },
      FRAC: {
        name: "Product fractionator",
        kind: "tower",
        x: 65,
        y: 18,
        group: "",
        tags: []
      },
      H2: {
        name: "Fresh H2 supply",
        kind: "terminal",
        x: -2,
        y: -16,
        group: "",
        tags: []
      },
      PURGE: {
        name: "Gas purge / treatment",
        kind: "terminal",
        x: 50,
        y: -24,
        group: "",
        tags: []
      },
      PRODUCT: {
        name: "Naphtha / kerosene / diesel",
        kind: "terminal",
        x: 75,
        y: 18,
        group: "",
        tags: []
      },
      GAS: {
        name: "Off-gas",
        kind: "terminal",
        x: 57,
        y: -17,
        group: "",
        tags: []
      },
      AIRC: {
        name: "Combustion air",
        kind: "terminal",
        x: 16,
        y: 30,
        group: "",
        tags: []
      },
      LUBE: {
        name: "Lube oil reservoir",
        kind: "vessel",
        x: 28,
        y: -17,
        group: "",
        tags: []
      },
      "C-2201": {
        name: "보충 수소 압축기 (Make-up Hydrogen Compressor)",
        kind: "RC",
        x: 7,
        y: -14,
        group: "수소 공급 / 보충 수소 압축",
        tags: [
          "VI-2201A",
          "VI-2201B",
          "TI-2201A",
          "TI-2201B",
          "TI-2201C",
          "PI-2201A",
          "PI-2201B",
          "PI-2201C",
          "FI-2201",
          "SI-2201"
        ],
        sensors: [
          {
            id: "VI-2201A",
            name: "크랭크 프레임 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-2201B",
            name: "실린더 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-2201A",
            name: "메인 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-2201B",
            name: "흡입 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-2201C",
            name: "토출 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-2201A",
            name: "흡입압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "PI-2201B",
            name: "토출압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "PI-2201C",
            name: "1단 토출(단간) 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "FI-2201",
            name: "토출 가스 유량",
            unit: "Nm3/h",
            type: "유량"
          },
          {
            id: "SI-2201",
            name: "압축기 회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        workbook: "HOU_C-2201.xlsx",
        unit_group_id: "UG-HOU-02",
        unit_id: "UNIT-HOU-02"
      },
      "C-2301": {
        name: "수소 순환 압축기 (Recycle Gas Compressor)",
        kind: "CC",
        x: 39,
        y: -10,
        group: "수첨반응 / 수소 순환",
        tags: [
          "VI-2301A",
          "VI-2301B",
          "VI-2301C",
          "VI-2301D",
          "TI-2301A",
          "TI-2301B",
          "ZI-2301",
          "PI-2301A",
          "PI-2301B",
          "TI-2301C",
          "TI-2301D",
          "FI-2301",
          "SI-2301"
        ],
        sensors: [
          {
            id: "VI-2301A",
            name: "구동측 축 진동 (X)",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "VI-2301B",
            name: "구동측 축 진동 (Y)",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "VI-2301C",
            name: "반구동측 축 진동 (X)",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "VI-2301D",
            name: "반구동측 축 진동 (Y)",
            unit: "um pk-pk",
            type: "진동"
          },
          {
            id: "TI-2301A",
            name: "구동측 저널 베어링 패드 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-2301B",
            name: "반구동측 저널 베어링 패드 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "ZI-2301",
            name: "축방향 위치",
            unit: "mm",
            type: "축방향 위치"
          },
          {
            id: "PI-2301A",
            name: "흡입압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "PI-2301B",
            name: "토출압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "TI-2301C",
            name: "흡입 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-2301D",
            name: "토출 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "FI-2301",
            name: "순환 가스 유량",
            unit: "Nm3/h",
            type: "유량"
          },
          {
            id: "SI-2301",
            name: "회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        workbook: "HOU_C-2301.xlsx",
        unit_group_id: "UG-HOU-03",
        unit_id: "UNIT-HOU-03"
      },
      "FN-2401": {
        name: "반응기 가열로 FD/ID 팬 (FD/ID Fan)",
        kind: "FN",
        x: 11,
        y: 29,
        group: "수첨반응 / 반응기 가열",
        tags: [
          "VI-2401A",
          "VI-2401B",
          "TI-2401A",
          "TI-2401B",
          "II-2401",
          "SI-2401",
          "FI-2401",
          "PDI-2401"
        ],
        sensors: [
          {
            id: "VI-2401A",
            name: "팬 구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-2401B",
            name: "팬 반구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-2401A",
            name: "팬 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-2401B",
            name: "팬 반구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "II-2401",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "SI-2401",
            name: "팬 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "FI-2401",
            name: "공기 유량",
            unit: "Nm3/h",
            type: "유량"
          },
          {
            id: "PDI-2401",
            name: "팬 차압",
            unit: "mmH2O",
            type: "차압"
          }
        ],
        workbook: "HOU_FN-2401.xlsx",
        unit_group_id: "UG-HOU-03",
        unit_id: "UNIT-HOU-04"
      },
      "P-2101": {
        name: "고압 원료 공급 펌프 (High Pressure Feed Pump)",
        kind: "PM",
        x: 10,
        y: 9,
        group: "원료 공급 / 원료 가압·공급",
        tags: [
          "VI-2101A",
          "VI-2101B",
          "TI-2101A",
          "TI-2101B",
          "PI-2101A",
          "PI-2101B",
          "FI-2101",
          "II-2101",
          "PDI-2101-STR",
          "PI-2101-STR",
          "SI-2101",
          "PI-2101B-D2"
        ],
        sensors: [
          {
            id: "VI-2101A",
            name: "펌프 구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-2101B",
            name: "펌프 반구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-2101A",
            name: "펌프 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-2101B",
            name: "펌프 반구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-2101A",
            name: "펌프 흡입압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "PI-2101B",
            name: "1단 토출 압력 (2단으로 가는 중간 압력)",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "FI-2101",
            name: "펌프 토출 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-2101",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-2101-STR",
            name: "흡입 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-2101-STR",
            name: "스트레이너 앞 흡입 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "SI-2101",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "PI-2101B-D2",
            name: "토출 압력 이중화 전송기",
            unit: "kg/cm2(g)",
            type: "압력"
          }
        ],
        workbook: "HOU_P-2101.xlsx",
        unit_group_id: "UG-HOU-01",
        unit_id: "UNIT-HOU-01"
      },
      "P-2501": {
        name: "압축기 윤활유 펌프 (Lube Oil Pump)",
        kind: "PM",
        x: 30,
        y: -9,
        group: "기액 분리·순환 / 압축기 지원",
        tags: [
          "VI-2501",
          "TI-2501A",
          "PI-2501",
          "TI-2501B",
          "FI-2501",
          "II-2501"
        ],
        sensors: [
          {
            id: "VI-2501",
            name: "펌프 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-2501A",
            name: "펌프 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-2501",
            name: "윤활유 토출압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "TI-2501B",
            name: "윤활유 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "FI-2501",
            name: "윤활유 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-2501",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          }
        ],
        workbook: "HOU_P-2501.xlsx",
        unit_group_id: "UG-HOU-04",
        unit_id: "UNIT-HOU-05"
      },
      "P-2601": {
        name: "분별탑 환류 펌프 (Reflux Pump)",
        kind: "PM",
        x: 64,
        y: 9,
        group: "생성물 분별 / 분별탑 환류",
        tags: [
          "VI-2601A",
          "VI-2601B",
          "TI-2601A",
          "TI-2601B",
          "PI-2601A",
          "PI-2601B",
          "FI-2601",
          "II-2601"
        ],
        sensors: [
          {
            id: "VI-2601A",
            name: "펌프 구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-2601B",
            name: "펌프 반구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-2601A",
            name: "펌프 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-2601B",
            name: "펌프 반구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-2601A",
            name: "펌프 흡입압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "PI-2601B",
            name: "펌프 토출압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "FI-2601",
            name: "환류 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-2601",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          }
        ],
        workbook: "HOU_P-2601.xlsx",
        unit_group_id: "UG-HOU-05",
        unit_id: "UNIT-HOU-06"
      },
      "P-2701": {
        name: "미전환유 순환 펌프 (Unconverted Oil Recycle Pump)",
        kind: "PM",
        x: 73,
        y: 9,
        group: "생성물 분별 / 미전환유 순환",
        tags: [
          "VI-2701A",
          "VI-2701B",
          "TI-2701A",
          "TI-2701B",
          "TI-2701C",
          "PI-2701A",
          "PI-2701B",
          "FI-2701",
          "II-2701",
          "PDI-2701-STR",
          "PI-2701-STR",
          "SI-2701",
          "ZI-2701-FCV",
          "PI-2701B-D2"
        ],
        sensors: [
          {
            id: "VI-2701A",
            name: "펌프 구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-2701B",
            name: "펌프 반구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-2701A",
            name: "펌프 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-2701B",
            name: "펌프 반구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-2701C",
            name: "취급 유체 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-2701A",
            name: "펌프 흡입압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "PI-2701B",
            name: "펌프 토출압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "FI-2701",
            name: "순환 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-2701",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-2701-STR",
            name: "후속 펌프 흡입 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-2701-STR",
            name: "후속 펌프 스트레이너 앞 흡입 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "SI-2701",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "ZI-2701-FCV",
            name: "제품 제어밸브 개도(위치 전송기)",
            unit: "%",
            type: "압력"
          },
          {
            id: "PI-2701B-D2",
            name: "토출 압력 이중화 전송기",
            unit: "kg/cm2(g)",
            type: "압력"
          }
        ],
        workbook: "HOU_P-2701.xlsx",
        unit_group_id: "UG-HOU-05",
        unit_id: "UNIT-HOU-07"
      },
      HX: {
        kind: "exchanger",
        name: "원료·반응 유출물 열교환기",
        group: "",
        tags: [],
        x: 27,
        y: 18
      },
      "P-2101-S2": {
        name: "고압 원료 공급 펌프 2단 (High Pressure Feed Pump Stage 2)",
        kind: "PM",
        x: 10,
        y: 3,
        group: "원료 공급 / 원료 가압·공급",
        tags: [
          "VI-2101S2A",
          "VI-2101S2B",
          "TI-2101S2A",
          "TI-2101S2B",
          "PI-2101S2A",
          "PI-2101S2B",
          "FI-2101S2",
          "II-2101S2",
          "PDI-2101S2-STR",
          "PI-2101S2-STR",
          "SI-2101S2",
          "PI-2101S2B-D2"
        ],
        sensors: [
          {
            id: "VI-2101S2A",
            name: "펌프 구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-2101S2B",
            name: "펌프 반구동측 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-2101S2A",
            name: "펌프 구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-2101S2B",
            name: "펌프 반구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-2101S2A",
            name: "2단 흡입 압력 (중간 압력)",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "PI-2101S2B",
            name: "2단 최종 토출 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "FI-2101S2",
            name: "펌프 토출 유량",
            unit: "m3/h",
            type: "유량"
          },
          {
            id: "II-2101S2",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "PDI-2101S2-STR",
            name: "단간(1단 출구 → 2단 흡입) 스트레이너 차압",
            unit: "kPa",
            type: "압력"
          },
          {
            id: "PI-2101S2-STR",
            name: "스트레이너 앞 단간(1단 출구 → 2단 흡입) 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "SI-2101S2",
            name: "펌프 회전속도",
            unit: "rpm",
            type: "회전속도"
          },
          {
            id: "PI-2101S2B-D2",
            name: "토출 압력 이중화 전송기",
            unit: "kg/cm2(g)",
            type: "압력"
          }
        ],
        unit_group_id: "UG-HOU-01",
        unit_id: "UNIT-HOU-01"
      },
      "M-2201": {
        name: "보충 수소 압축기 구동 모터 (Make-up Hydrogen Compressor Motor)",
        kind: "MT",
        x: 1,
        y: -14,
        group: "수소 계통 / 압축기 축 구동",
        tags: [
          "VI-A-M2201",
          "TI-B-M2201",
          "II-M2201",
          "SI-M2201"
        ],
        sensors: [
          {
            id: "VI-A-M2201",
            name: "구동측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-M2201",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "II-M2201",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "SI-M2201",
            name: "모터 회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        unit_group_id: "UG-HOU-02",
        unit_id: "UNIT-HOU-02"
      },
      "M-2301": {
        name: "순환가스 압축기 구동 VFD 모터 (Recycle Gas Compressor VFD Motor)",
        kind: "MT",
        x: 27,
        y: -10,
        group: "수소 계통 / 압축기 축 구동",
        tags: [
          "VI-A-M2301",
          "TI-B-M2301",
          "II-M2301",
          "SI-M2301"
        ],
        sensors: [
          {
            id: "VI-A-M2301",
            name: "구동측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-M2301",
            name: "구동측 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "II-M2301",
            name: "모터 전류",
            unit: "A",
            type: "전류"
          },
          {
            id: "SI-M2301",
            name: "모터 회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        unit_group_id: "UG-HOU-03",
        unit_id: "UNIT-HOU-03"
      },
      "GB-2301": {
        name: "순환가스 압축기 증속 기어박스 (Recycle Gas Compressor Gearbox)",
        kind: "GB",
        x: 33,
        y: -10,
        group: "수소 계통 / 압축기 축 구동",
        tags: [
          "VI-O-GB2301",
          "VI-I-GB2301",
          "TI-B-GB2301",
          "TI-LO-GB2301",
          "PI-LO-GB2301",
          "SI-GB2301"
        ],
        sensors: [
          {
            id: "VI-O-GB2301",
            name: "출력축(고속)측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "VI-I-GB2301",
            name: "입력축(저속)측 케이싱 진동",
            unit: "mm/s RMS",
            type: "진동"
          },
          {
            id: "TI-B-GB2301",
            name: "출력축 베어링 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "TI-LO-GB2301",
            name: "윤활유 공급 온도",
            unit: "DEG C",
            type: "온도"
          },
          {
            id: "PI-LO-GB2301",
            name: "윤활유 공급 압력",
            unit: "kg/cm2(g)",
            type: "압력"
          },
          {
            id: "SI-GB2301",
            name: "출력축 회전속도",
            unit: "rpm",
            type: "회전속도"
          }
        ],
        unit_group_id: "UG-HOU-03",
        unit_id: "UNIT-HOU-03"
      }
    },
    edges: [
      [
        "FEED",
        "P-2101",
        "feed",
        "process"
      ],
      [
        "MIX",
        "HX",
        "저온측",
        "process"
      ],
      [
        "HX",
        "FURN",
        "저온측",
        "process"
      ],
      [
        "FURN",
        "REACT",
        "heated feed",
        "process"
      ],
      [
        "REACT",
        "HX",
        "고온측",
        "process"
      ],
      [
        "HX",
        "SEP",
        "고온측",
        "process"
      ],
      [
        "SEP",
        "STRIP",
        "liquid product",
        "process"
      ],
      [
        "SEP",
        "PURGE",
        "purge",
        "utility"
      ],
      [
        "SEP",
        "C-2301",
        "H2-rich recycle",
        "utility"
      ],
      [
        "STRIP",
        "FRAC",
        "stripped oil",
        "process"
      ],
      [
        "STRIP",
        "GAS",
        "gas",
        "utility"
      ],
      [
        "FRAC",
        "PRODUCT",
        "distillates",
        "process"
      ],
      [
        "FRAC",
        "P-2601",
        "overhead liquid",
        "process"
      ],
      [
        "FRAC",
        "P-2701",
        "unconverted oil",
        "process"
      ],
      [
        "H2",
        "C-2201",
        "make-up H2",
        "utility"
      ],
      [
        "AIRC",
        "FN-2401",
        "air / draft",
        "utility"
      ],
      [
        "LUBE",
        "P-2501",
        "lubricant",
        "utility"
      ],
      [
        "C-2201",
        "MIX",
        "H2",
        "utility"
      ],
      [
        "C-2301",
        "MIX",
        "recycle H2",
        "utility"
      ],
      [
        "FN-2401",
        "FURN",
        "combustion air",
        "utility"
      ],
      [
        "P-2101-S2",
        "MIX",
        "pressurized feed",
        "process"
      ],
      [
        "P-2501",
        "C-2301",
        "lube oil",
        "utility"
      ],
      [
        "P-2601",
        "FRAC",
        "reflux",
        "process"
      ],
      [
        "P-2701",
        "MIX",
        "UCO recycle",
        "process"
      ],
      [
        "C-2201",
        "C-2301",
        "보충 수소",
        "utility"
      ],
      [
        "P-2101",
        "P-2101-S2",
        "stage 1 discharge",
        "process"
      ],
      [
        "P-2501",
        "GB-2301",
        "lube oil",
        "utility"
      ],
      [
        "M-2201",
        "C-2201",
        "축 구동",
        "drives"
      ],
      [
        "M-2301",
        "GB-2301",
        "축 구동",
        "drives"
      ],
      [
        "GB-2301",
        "C-2301",
        "축 구동",
        "drives"
      ]
    ],
    flowMarkerBaseline: {
      0: 6,
      1: 8,
      2: 13,
      3: 12,
      4: 8,
      5: 9,
      6: 6,
      9: 6,
      11: 6,
      12: 6,
      13: 7,
      20: 5,
      22: 5,
      23: 13
    },
    relations: [
      [
        "P-2101",
        "P-2101-S2",
        "series"
      ],
      [
        "M-2201",
        "C-2201",
        "drives"
      ],
      [
        "M-2301",
        "GB-2301",
        "drives"
      ],
      [
        "GB-2301",
        "C-2301",
        "drives"
      ]
    ],
    unit_groups: [
      {
        id: "UG-HOU-01",
        name: "원료 공급",
        units: [
          {
            id: "UNIT-HOU-01",
            name: "원료 가압·공급"
          }
        ]
      },
      {
        id: "UG-HOU-02",
        name: "수소 공급",
        units: [
          {
            id: "UNIT-HOU-02",
            name: "보충 수소 압축"
          }
        ]
      },
      {
        id: "UG-HOU-03",
        name: "수첨반응",
        units: [
          {
            id: "UNIT-HOU-03",
            name: "수소 순환"
          },
          {
            id: "UNIT-HOU-04",
            name: "반응기 가열"
          }
        ]
      },
      {
        id: "UG-HOU-04",
        name: "기액 분리·순환",
        units: [
          {
            id: "UNIT-HOU-05",
            name: "압축기 지원"
          }
        ]
      },
      {
        id: "UG-HOU-05",
        name: "생성물 분별",
        units: [
          {
            id: "UNIT-HOU-06",
            name: "분별탑 환류"
          },
          {
            id: "UNIT-HOU-07",
            name: "미전환유 순환"
          }
        ]
      }
    ]
  }
};
window.refineryAlarmImpact = function(e, t) {
  const n = [...t].map((a) => ({ key: a, side: "", utility: !0 })), r = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  for (let a = 0; a < n.length; a++) {
    const { key: o, side: l, utility: u } = n[a], c = JSON.stringify([o, l, u]);
    r.has(c) || (r.add(c), e.edges.forEach(([d, f, p, y], g) => {
      if (d !== o || o === "HX" && l && p !== l) return;
      const b = y === "process";
      !b && !u || (i.add(g), s.add(f), n.push({ key: f, side: f === "HX" ? p : "", utility: !b }));
    }));
  }
  return { affectedNodes: s, affectedEdges: i };
};
/**
* @vue/shared v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Hl(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ct = {}, Kr = [], Bn = () => {
}, Qd = () => !1, Ma = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Oa = (e) => e.startsWith("onUpdate:"), Dt = Object.assign, jl = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, _h = Object.prototype.hasOwnProperty, et = (e, t) => _h.call(e, t), Fe = Array.isArray, wr = (e) => Ii(e) === "[object Map]", ia = (e) => Ii(e) === "[object Set]", Fu = (e) => Ii(e) === "[object Date]", He = (e) => typeof e == "function", ft = (e) => typeof e == "string", rn = (e) => typeof e == "symbol", st = (e) => e !== null && typeof e == "object", ef = (e) => (st(e) || He(e)) && He(e.then) && He(e.catch), tf = Object.prototype.toString, Ii = (e) => tf.call(e), Ih = (e) => Ii(e).slice(8, -1), nf = (e) => Ii(e) === "[object Object]", $a = (e) => ft(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ti = /* @__PURE__ */ Hl(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Da = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, wh = /-\w/g, $t = Da(
  (e) => e.replace(wh, (t) => t.slice(1).toUpperCase())
), Sh = /\B([A-Z])/g, Tr = Da(
  (e) => e.replace(Sh, "-$1").toLowerCase()
), qa = Da((e) => e.charAt(0).toUpperCase() + e.slice(1)), ni = Da(
  (e) => e ? `on${qa(e)}` : ""
), bn = (e, t) => !Object.is(e, t), Ji = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, rf = (e, t, n, r = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: r,
    value: n
  });
}, zl = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Lu;
const Ba = () => Lu || (Lu = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ct(e) {
  if (Fe(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const r = e[n], s = ft(r) ? kh(r) : Ct(r);
      if (s)
        for (const i in s)
          t[i] = s[i];
    }
    return t;
  } else if (ft(e) || st(e))
    return e;
}
const Ph = /;(?![^(]*\))/g, xh = /:([^]+)/, Ch = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function kh(e) {
  const t = {};
  return e.replace(Ch, (n) => n.startsWith("/*") ? "" : n).split(Ph).forEach((n) => {
    if (n) {
      const r = n.split(xh);
      r.length > 1 && (t[r[0].trim()] = r[1].trim());
    }
  }), t;
}
function Ge(e) {
  let t = "";
  if (ft(e))
    t = e;
  else if (Fe(e))
    for (let n = 0; n < e.length; n++) {
      const r = Ge(e[n]);
      r && (t += r + " ");
    }
  else if (st(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function pn(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !ft(t) && (e.class = Ge(t)), n && (e.style = Ct(n)), e;
}
const Ah = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Rh = /* @__PURE__ */ Hl(Ah);
function sf(e) {
  return !!e || e === "";
}
function Th(e, t, n) {
  if (e.length !== t.length) return !1;
  let r = !0;
  for (let s = 0; r && s < e.length; s++)
    r = Na(e[s], t[s], n);
  return r;
}
function Vu(e, t, n) {
  if (e.size !== t.size) return !1;
  const r = Array.from(t), s = new Uint8Array(r.length);
  for (const i of e) {
    let a = -1;
    for (let o = 0; o < r.length; o++)
      if (!s[o] && Na(i, r[o], n)) {
        a = o;
        break;
      }
    if (a < 0) return !1;
    s[a] = 1;
  }
  return !0;
}
function Eh(e, t, n) {
  let r = wr(e), s = wr(t);
  if (r || s || (r = ia(e), s = ia(t), r || s))
    return r && s ? Vu(e, t, n) : !1;
  const i = Object.keys(e).length, a = Object.keys(t).length;
  if (i !== a)
    return !1;
  for (const o in e) {
    const l = e.hasOwnProperty(o), u = t.hasOwnProperty(o);
    if (l && !u || !l && u || !Na(e[o], t[o], n))
      return !1;
  }
  return String(e) === String(t);
}
function Uu(e, t, n, r) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [s, i] = n;
  if (s.has(e) || i.has(t))
    return s.get(e) === t && i.get(t) === e;
  s.set(e, t), i.set(t, e);
  const a = r(e, t, n);
  return s.delete(e), i.delete(t), a;
}
function Na(e, t, n) {
  if (e === t) return !0;
  let r = Fu(e), s = Fu(t);
  return r || s ? r && s ? e.getTime() === t.getTime() : !1 : (r = rn(e), s = rn(t), r || s ? e === t : (r = Fe(e), s = Fe(t), r || s ? r && s ? Uu(e, t, n, Th) : !1 : (r = st(e), s = st(t), r || s ? !r || !s ? !1 : Uu(e, t, n, Eh) : String(e) === String(t))));
}
const af = (e) => !!(e && e.__v_isRef === !0), $ = (e) => ft(e) ? e : e == null ? "" : Fe(e) || st(e) && (e.toString === tf || !He(e.toString)) ? af(e) ? $(e.value) : JSON.stringify(e, of, 2) : String(e), of = (e, t) => af(t) ? of(e, t.value) : wr(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [r, s], i) => (n[wo(r, i) + " =>"] = s, n),
    {}
  )
} : ia(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => wo(n))
} : rn(t) ? wo(t) : st(t) && !Fe(t) && !nf(t) ? String(t) : t, wo = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    rn(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let xt;
class lf {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && xt && (xt.active ? (this.parent = xt, this.index = (xt.scopes || (xt.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const r = this.scopes.slice();
        for (t = 0, n = r.length; t < n; t++)
          r[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].resume();
      }
      const r = this.effects.slice();
      for (t = 0, n = r.length; t < n; t++)
        r[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = xt;
      try {
        return xt = this, t();
      } finally {
        xt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = xt, xt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (xt === this)
        xt = this.prevScope;
      else {
        let t = xt;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, r;
      for (n = 0, r = this.effects.length; n < r; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, r = this.cleanups.length; n < r; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const s = this.scopes.slice();
        for (n = 0, r = s.length; n < r; n++)
          s[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Fa(e) {
  return new lf(e);
}
function La() {
  return xt;
}
function Kl(e, t = !1) {
  xt && xt.cleanups.push(e);
}
let dt;
const So = /* @__PURE__ */ new WeakSet();
class uf {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, xt && (xt.active ? xt.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, So.has(this) && (So.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || df(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Gu(this), ff(this);
    const t = dt, n = wn;
    dt = this, wn = !0;
    try {
      return this.fn();
    } finally {
      pf(this), dt = t, wn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Yl(t);
      this.deps = this.depsTail = void 0, Gu(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? So.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    rl(this) && this.run();
  }
  get dirty() {
    return rl(this);
  }
}
let cf = 0, ri, si;
function df(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = si, si = e;
    return;
  }
  e.next = ri, ri = e;
}
function Wl() {
  cf++;
}
function Xl() {
  if (--cf > 0)
    return;
  if (si) {
    let t = si;
    for (si = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; ri; ) {
    let t = ri;
    for (ri = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (r) {
          e || (e = r);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function ff(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function pf(e) {
  let t, n = e.depsTail, r = n;
  for (; r; ) {
    const s = r.prevDep;
    r.version === -1 ? (r === n && (n = s), Yl(r), Mh(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = s;
  }
  e.deps = t, e.depsTail = n;
}
function rl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (mf(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function mf(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === di) || (e.globalVersion = di, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !rl(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = dt, r = wn;
  dt = e, wn = !0;
  try {
    ff(e);
    const s = e.fn(e._value);
    (t.version === 0 || bn(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    dt = n, wn = r, pf(e), e.flags &= -3;
  }
}
function Yl(e, t = !1) {
  const { dep: n, prevSub: r, nextSub: s } = e;
  if (r && (r.nextSub = s, e.prevSub = void 0), s && (s.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      Yl(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Mh(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let wn = !0;
const hf = [];
function Fn() {
  hf.push(wn), wn = !1;
}
function Ln() {
  const e = hf.pop();
  wn = e === void 0 ? !0 : e;
}
function Gu(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = dt;
    dt = void 0;
    try {
      t();
    } finally {
      dt = n;
    }
  }
}
let di = 0;
class Oh {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Va {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!dt || !wn || dt === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== dt)
      n = this.activeLink = new Oh(dt, this), dt.deps ? (n.prevDep = dt.depsTail, dt.depsTail.nextDep = n, dt.depsTail = n) : dt.deps = dt.depsTail = n, vf(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = dt.depsTail, n.nextDep = void 0, dt.depsTail.nextDep = n, dt.depsTail = n, dt.deps === n && (dt.deps = r);
    }
    return n;
  }
  trigger(t) {
    this.version++, di++, this.notify(t);
  }
  notify(t) {
    Wl();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Xl();
    }
  }
}
function vf(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let r = t.deps; r; r = r.nextDep)
        vf(r);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const aa = /* @__PURE__ */ new WeakMap(), Yr = /* @__PURE__ */ Symbol(
  ""
), sl = /* @__PURE__ */ Symbol(
  ""
), fi = /* @__PURE__ */ Symbol(
  ""
);
function Bt(e, t, n) {
  if (wn && dt) {
    let r = aa.get(e);
    r || aa.set(e, r = /* @__PURE__ */ new Map());
    let s = r.get(n);
    s || (r.set(n, s = new Va()), s.map = r, s.key = n), s.track();
  }
}
function Zn(e, t, n, r, s, i) {
  const a = aa.get(e);
  if (!a) {
    di++;
    return;
  }
  const o = (l) => {
    l && l.trigger();
  };
  if (Wl(), t === "clear")
    a.forEach(o);
  else {
    const l = Fe(e), u = l && $a(n);
    if (l && n === "length") {
      const c = Number(r);
      a.forEach((d, f) => {
        (f === "length" || f === fi || !rn(f) && f >= c) && o(d);
      });
    } else
      switch ((n !== void 0 || a.has(void 0)) && o(a.get(n)), u && o(a.get(fi)), t) {
        case "add":
          l ? u && o(a.get("length")) : (o(a.get(Yr)), wr(e) && o(a.get(sl)));
          break;
        case "delete":
          l || (o(a.get(Yr)), wr(e) && o(a.get(sl)));
          break;
        case "set":
          wr(e) && o(a.get(Yr));
          break;
      }
  }
  Xl();
}
function $h(e, t) {
  const n = aa.get(e);
  return n && n.get(t);
}
function us(e) {
  const t = /* @__PURE__ */ Qe(e);
  return t === e || (Bt(t, "iterate", fi), /* @__PURE__ */ tn(e)) ? t : /* @__PURE__ */ Vn(e) ? /* @__PURE__ */ Nn(e) ? t.map((n) => Pr(mn(n))) : t.map(Pr) : t.map(mn);
}
function Ua(e) {
  return Bt(e = /* @__PURE__ */ Qe(e), "iterate", fi), e;
}
function En(e, t) {
  return /* @__PURE__ */ Vn(e) ? Pr(/* @__PURE__ */ Nn(e) ? mn(t) : t) : mn(t);
}
const Dh = {
  __proto__: null,
  [Symbol.iterator]() {
    return Po(this, Symbol.iterator, (e) => En(this, e));
  },
  concat(...e) {
    return us(this).concat(
      ...e.map((t) => Fe(t) ? us(t) : t)
    );
  },
  entries() {
    return Po(this, "entries", (e) => (e[1] = En(this, e[1]), e));
  },
  every(e, t) {
    return jn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return jn(
      this,
      "filter",
      e,
      t,
      (n) => n.map((r) => En(this, r)),
      arguments
    );
  },
  find(e, t) {
    return jn(
      this,
      "find",
      e,
      t,
      (n) => En(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return jn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return jn(
      this,
      "findLast",
      e,
      t,
      (n) => En(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return jn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return jn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return xo(this, "includes", e);
  },
  indexOf(...e) {
    return xo(this, "indexOf", e);
  },
  join(e) {
    return us(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return xo(this, "lastIndexOf", e);
  },
  map(e, t) {
    return jn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Gs(this, "pop");
  },
  push(...e) {
    return Gs(this, "push", e);
  },
  reduce(e, ...t) {
    return ju(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ju(this, "reduceRight", e, t);
  },
  shift() {
    return Gs(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return jn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Gs(this, "splice", e);
  },
  toReversed() {
    return us(this).toReversed();
  },
  toSorted(e) {
    return us(this).toSorted(e);
  },
  toSpliced(...e) {
    return us(this).toSpliced(...e);
  },
  unshift(...e) {
    return Gs(this, "unshift", e);
  },
  values() {
    return Po(this, "values", (e) => En(this, e));
  }
};
function Po(e, t, n) {
  const r = Ua(e), s = r[t], i = s.call(r);
  if (r !== e && !/* @__PURE__ */ tn(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const a = Object.create(Object.getPrototypeOf(i));
      return a.next = () => Hu(i.next(), n), s !== gf[t] && Object.defineProperties(a, {
        return: {
          get() {
            const o = i.return;
            return typeof o == "function" ? o.bind(i) : o;
          }
        },
        throw: {
          get() {
            const o = i.throw;
            return typeof o == "function" ? o.bind(i) : o;
          }
        }
      }), a;
    }
    i._next = i.next, i.next = () => Hu(i._next(), n);
  }
  return i;
}
function Hu(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const gf = Array.prototype;
function jn(e, t, n, r, s, i) {
  const a = Ua(e), o = a !== e && !/* @__PURE__ */ tn(e), l = a[t];
  if (l !== gf[t]) {
    const d = l.apply(e, i);
    return o ? mn(d) : d;
  }
  let u = n;
  a !== e && (o ? u = function(d, f) {
    return n.call(this, En(e, d), f, e);
  } : n.length > 2 && (u = function(d, f) {
    return n.call(this, d, f, e);
  }));
  const c = l.call(a, u, r);
  return o && s ? s(c) : c;
}
function ju(e, t, n, r) {
  const s = Ua(e), i = s !== e && !/* @__PURE__ */ tn(e);
  let a = n, o = !1;
  s !== e && (i ? (o = r.length === 0, a = function(u, c, d) {
    return o && (o = !1, u = En(e, u)), n.call(this, u, En(e, c), d, e);
  }) : n.length > 3 && (a = function(u, c, d) {
    return n.call(this, u, c, d, e);
  }));
  const l = s[t](a, ...r);
  return o ? En(e, l) : l;
}
function xo(e, t, n) {
  const r = /* @__PURE__ */ Qe(e);
  Bt(r, "iterate", fi);
  const s = r[t](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ ja(n[0]) ? (n[0] = /* @__PURE__ */ Qe(n[0]), r[t](...n)) : s;
}
function Gs(e, t, n = []) {
  Fn(), Wl();
  const r = (/* @__PURE__ */ Qe(e))[t].apply(e, n);
  return Xl(), Ln(), r;
}
const qh = /* @__PURE__ */ Hl("__proto__,__v_isRef,__isVue"), yf = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(rn)
);
function Bh(e) {
  rn(e) || (e = String(e));
  const t = /* @__PURE__ */ Qe(this);
  return Bt(t, "has", e), t.hasOwnProperty(e);
}
class bf {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, r) {
    if (n === "__v_skip") return t.__v_skip;
    const s = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !s;
    if (n === "__v_isReadonly")
      return s;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return r === (s ? i ? xf : Pf : i ? Sf : wf).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(r) ? t : void 0;
    const a = Fe(t);
    if (!s) {
      let l;
      if (a && (l = Dh[n]))
        return l;
      if (n === "hasOwnProperty")
        return Bh;
    }
    const o = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ We(t) ? t : r
    );
    if ((rn(n) ? yf.has(n) : qh(n)) || (s || Bt(t, "get", n), i))
      return o;
    if (/* @__PURE__ */ We(o)) {
      const l = a && $a(n) ? o : o.value;
      return s && st(l) ? /* @__PURE__ */ al(l) : l;
    }
    return st(o) ? s ? /* @__PURE__ */ al(o) : /* @__PURE__ */ Yt(o) : o;
  }
}
class _f extends bf {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, r, s) {
    let i = t[n];
    const a = Fe(t) && $a(n);
    if (!this._isShallow) {
      const u = /* @__PURE__ */ Vn(i);
      if (!/* @__PURE__ */ tn(r) && !/* @__PURE__ */ Vn(r) && (i = /* @__PURE__ */ Qe(i), r = /* @__PURE__ */ Qe(r)), !a && /* @__PURE__ */ We(i) && !/* @__PURE__ */ We(r))
        return u || (i.value = r), !0;
    }
    const o = a ? Number(n) < t.length : et(t, n), l = Reflect.set(
      t,
      n,
      r,
      /* @__PURE__ */ We(t) ? t : s
    );
    return t === /* @__PURE__ */ Qe(s) && l && (o ? bn(r, i) && Zn(t, "set", n, r) : Zn(t, "add", n, r)), l;
  }
  deleteProperty(t, n) {
    const r = et(t, n);
    t[n];
    const s = Reflect.deleteProperty(t, n);
    return s && r && Zn(t, "delete", n, void 0), s;
  }
  has(t, n) {
    const r = Reflect.has(t, n);
    return (!rn(n) || !yf.has(n)) && Bt(t, "has", n), r;
  }
  ownKeys(t) {
    return Bt(
      t,
      "iterate",
      Fe(t) ? "length" : Yr
    ), Reflect.ownKeys(t);
  }
}
class If extends bf {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const Nh = /* @__PURE__ */ new _f(), Fh = /* @__PURE__ */ new If(), Lh = /* @__PURE__ */ new _f(!0), Vh = /* @__PURE__ */ new If(!0), il = (e) => e, Mi = (e) => Reflect.getPrototypeOf(e);
function Uh(e, t, n) {
  return function(...r) {
    const s = this.__v_raw, i = /* @__PURE__ */ Qe(s), a = wr(i), o = e === "entries" || e === Symbol.iterator && a, l = e === "keys" && a, u = s[e](...r), c = n ? il : t ? Pr : mn;
    return !t && Bt(
      i,
      "iterate",
      l ? sl : Yr
    ), Dt(
      // inheriting all iterator properties
      Object.create(u),
      {
        // iterator protocol
        next() {
          const { value: d, done: f } = u.next();
          return f ? { value: d, done: f } : {
            value: o ? [c(d[0]), c(d[1])] : c(d),
            done: f
          };
        }
      }
    );
  };
}
function Oi(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Gh(e, t) {
  const n = {
    get(s) {
      const i = this.__v_raw, a = /* @__PURE__ */ Qe(i), o = /* @__PURE__ */ Qe(s);
      e || (bn(s, o) && Bt(a, "get", s), Bt(a, "get", o));
      const { has: l } = Mi(a), u = t ? il : e ? Pr : mn;
      if (l.call(a, s))
        return u(i.get(s));
      if (l.call(a, o))
        return u(i.get(o));
      i !== a && i.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && Bt(/* @__PURE__ */ Qe(s), "iterate", Yr), s.size;
    },
    has(s) {
      const i = this.__v_raw, a = /* @__PURE__ */ Qe(i), o = /* @__PURE__ */ Qe(s);
      return e || (bn(s, o) && Bt(a, "has", s), Bt(a, "has", o)), s === o ? i.has(s) : i.has(s) || i.has(o);
    },
    forEach(s, i) {
      const a = this, o = a.__v_raw, l = /* @__PURE__ */ Qe(o), u = t ? il : e ? Pr : mn;
      return !e && Bt(l, "iterate", Yr), o.forEach((c, d) => s.call(i, u(c), u(d), a));
    }
  };
  return Dt(
    n,
    e ? {
      add: Oi("add"),
      set: Oi("set"),
      delete: Oi("delete"),
      clear: Oi("clear")
    } : {
      add(s) {
        const i = /* @__PURE__ */ Qe(this), a = Mi(i), o = /* @__PURE__ */ Qe(s), l = !t && !/* @__PURE__ */ tn(s) && !/* @__PURE__ */ Vn(s) ? o : s;
        return a.has.call(i, l) || bn(s, l) && a.has.call(i, s) || bn(o, l) && a.has.call(i, o) || (i.add(l), Zn(i, "add", l, l)), this;
      },
      set(s, i) {
        !t && !/* @__PURE__ */ tn(i) && !/* @__PURE__ */ Vn(i) && (i = /* @__PURE__ */ Qe(i));
        const a = /* @__PURE__ */ Qe(this), { has: o, get: l } = Mi(a);
        let u = o.call(a, s);
        u || (s = /* @__PURE__ */ Qe(s), u = o.call(a, s));
        const c = l.call(a, s);
        return a.set(s, i), u ? bn(i, c) && Zn(a, "set", s, i) : Zn(a, "add", s, i), this;
      },
      delete(s) {
        const i = /* @__PURE__ */ Qe(this), { has: a, get: o } = Mi(i);
        let l = a.call(i, s);
        l || (s = /* @__PURE__ */ Qe(s), l = a.call(i, s)), o && o.call(i, s);
        const u = i.delete(s);
        return l && Zn(i, "delete", s, void 0), u;
      },
      clear() {
        const s = /* @__PURE__ */ Qe(this), i = s.size !== 0, a = s.clear();
        return i && Zn(
          s,
          "clear",
          void 0,
          void 0
        ), a;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((s) => {
    n[s] = Uh(s, e, t);
  }), n;
}
function Ga(e, t) {
  const n = Gh(e, t);
  return (r, s, i) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_isShallow" ? t : s === "__v_raw" ? r : Reflect.get(
    et(n, s) && s in r ? n : r,
    s,
    i
  );
}
const Hh = {
  get: /* @__PURE__ */ Ga(!1, !1)
}, jh = {
  get: /* @__PURE__ */ Ga(!1, !0)
}, zh = {
  get: /* @__PURE__ */ Ga(!0, !1)
}, Kh = {
  get: /* @__PURE__ */ Ga(!0, !0)
}, wf = /* @__PURE__ */ new WeakMap(), Sf = /* @__PURE__ */ new WeakMap(), Pf = /* @__PURE__ */ new WeakMap(), xf = /* @__PURE__ */ new WeakMap();
function Wh(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function Yt(e) {
  return /* @__PURE__ */ Vn(e) ? e : Ha(
    e,
    !1,
    Nh,
    Hh,
    wf
  );
}
// @__NO_SIDE_EFFECTS__
function Cf(e) {
  return Ha(
    e,
    !1,
    Lh,
    jh,
    Sf
  );
}
// @__NO_SIDE_EFFECTS__
function al(e) {
  return Ha(
    e,
    !0,
    Fh,
    zh,
    Pf
  );
}
// @__NO_SIDE_EFFECTS__
function Vr(e) {
  return Ha(
    e,
    !0,
    Vh,
    Kh,
    xf
  );
}
function Ha(e, t, n, r, s) {
  if (!st(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const i = s.get(e);
  if (i)
    return i;
  const a = Wh(Ih(e));
  if (a === 0)
    return e;
  const o = new Proxy(
    e,
    a === 2 ? r : n
  );
  return s.set(e, o), o;
}
// @__NO_SIDE_EFFECTS__
function Nn(e) {
  return /* @__PURE__ */ Vn(e) ? /* @__PURE__ */ Nn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Vn(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function tn(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function ja(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Qe(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ Qe(t) : e;
}
function za(e) {
  return !et(e, "__v_skip") && Object.isExtensible(e) && rf(e, "__v_skip", !0), e;
}
const mn = (e) => st(e) ? /* @__PURE__ */ Yt(e) : e, Pr = (e) => st(e) ? /* @__PURE__ */ al(e) : e;
// @__NO_SIDE_EFFECTS__
function We(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function F(e) {
  return kf(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Ka(e) {
  return kf(e, !0);
}
function kf(e, t) {
  return /* @__PURE__ */ We(e) ? e : new Xh(e, t);
}
class Xh {
  constructor(t, n) {
    this.dep = new Va(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ Qe(t), this._value = n ? t : mn(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, r = this.__v_isShallow || /* @__PURE__ */ tn(t) || /* @__PURE__ */ Vn(t);
    t = r ? t : /* @__PURE__ */ Qe(t), bn(t, n) && (this._rawValue = t, this._value = r ? t : mn(t), this.dep.trigger());
  }
}
function Yh(e) {
  e.dep && e.dep.trigger();
}
function h(e) {
  return /* @__PURE__ */ We(e) ? e.value : e;
}
function ht(e) {
  return He(e) ? e() : h(e);
}
const Zh = {
  get: (e, t, n) => t === "__v_raw" ? e : h(Reflect.get(e, t, n)),
  set: (e, t, n, r) => {
    const s = e[t];
    return /* @__PURE__ */ We(s) && !/* @__PURE__ */ We(n) ? (s.value = n, !0) : Reflect.set(e, t, n, r);
  }
};
function Af(e) {
  return /* @__PURE__ */ Nn(e) ? e : new Proxy(e, Zh);
}
class Jh {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Va(), { get: r, set: s } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = r, this._set = s;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Qh(e) {
  return new Jh(e);
}
// @__NO_SIDE_EFFECTS__
function sn(e) {
  const t = Fe(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Rf(e, n);
  return t;
}
class ev {
  constructor(t, n, r) {
    this._object = t, this._defaultValue = r, this.__v_isRef = !0, this._value = void 0, this._key = rn(n) ? n : String(n), this._raw = /* @__PURE__ */ Qe(t);
    let s = !0, i = t;
    if (!Fe(t) || rn(this._key) || !$a(this._key))
      do
        s = !/* @__PURE__ */ ja(i) || /* @__PURE__ */ tn(i);
      while (s && (i = i.__v_raw));
    this._shallow = s;
  }
  get value() {
    let t = this._object[this._key];
    return this._shallow && (t = h(t)), this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    if (this._shallow && /* @__PURE__ */ We(this._raw[this._key])) {
      const n = this._object[this._key];
      if (/* @__PURE__ */ We(n)) {
        n.value = t;
        return;
      }
    }
    this._object[this._key] = t;
  }
  get dep() {
    return $h(this._raw, this._key);
  }
}
class tv {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
// @__NO_SIDE_EFFECTS__
function nv(e, t, n) {
  return /* @__PURE__ */ We(e) ? e : He(e) ? new tv(e) : st(e) && arguments.length > 1 ? Rf(e, t, n) : /* @__PURE__ */ F(e);
}
function Rf(e, t, n) {
  return new ev(e, t, n);
}
class rv {
  constructor(t, n, r) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Va(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = di - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    dt !== this)
      return df(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return mf(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function sv(e, t, n = !1) {
  let r, s;
  return He(e) ? r = e : (r = e.get, s = e.set), new rv(r, s, n);
}
const $i = {}, oa = /* @__PURE__ */ new WeakMap();
let Ur;
function iv(e, t = !1, n = Ur) {
  if (n) {
    let r = oa.get(n);
    r || oa.set(n, r = []), r.push(e);
  }
}
function av(e, t, n = ct) {
  const { immediate: r, deep: s, once: i, scheduler: a, augmentJob: o, call: l } = n, u = (T) => s ? T : /* @__PURE__ */ tn(T) || s === !1 || s === 0 ? Jn(T, 1) : Jn(T);
  let c, d, f, p, y = !1, g = !1;
  if (/* @__PURE__ */ We(e) ? (d = () => e.value, y = /* @__PURE__ */ tn(e)) : /* @__PURE__ */ Nn(e) ? (d = () => u(e), y = !0) : Fe(e) ? (g = !0, y = e.some((T) => /* @__PURE__ */ Nn(T) || /* @__PURE__ */ tn(T)), d = () => e.map((T) => {
    if (/* @__PURE__ */ We(T))
      return T.value;
    if (/* @__PURE__ */ Nn(T))
      return u(T);
    if (He(T))
      return l ? l(T, 2) : T();
  })) : He(e) ? t ? d = l ? () => l(e, 2) : e : d = () => {
    if (f) {
      Fn();
      try {
        f();
      } finally {
        Ln();
      }
    }
    const T = Ur;
    Ur = c;
    try {
      return l ? l(e, 3, [p]) : e(p);
    } finally {
      Ur = T;
    }
  } : d = Bn, t && s) {
    const T = d, U = s === !0 ? 1 / 0 : s;
    d = () => Jn(T(), U);
  }
  const b = La(), P = () => {
    c.stop(), b && b.active && jl(b.effects, c);
  };
  if (i && t) {
    const T = t;
    t = (...U) => {
      try {
        return T(...U);
      } finally {
        P();
      }
    };
  }
  let I = g ? new Array(e.length).fill($i) : $i;
  const R = (T) => {
    if (!(!(c.flags & 1) || !c.dirty && !T))
      if (t) {
        const U = c.run();
        if (T || s || y || (g ? U.some((J, O) => bn(J, I[O])) : bn(U, I))) {
          const J = Ur;
          Fn();
          try {
            f && f(), Ur = c;
            const O = [
              U,
              // pass undefined as the old value when it's changed for the first time
              I === $i ? void 0 : g && I[0] === $i ? [] : I,
              p
            ];
            I = U, l ? l(t, 3, O) : (
              // @ts-expect-error
              t(...O)
            );
          } finally {
            Ur = J, Ln();
          }
        }
      } else
        c.run();
  };
  return o && o(R), c = new uf(d), c.scheduler = a ? () => a(R, !1) : R, p = (T) => iv(T, !1, c), f = c.onStop = () => {
    const T = oa.get(c);
    if (T) {
      if (l)
        l(T, 4);
      else
        for (const U of T) U();
      oa.delete(c);
    }
  }, t ? r ? R(!0) : I = c.run() : a ? a(R.bind(null, !0), !0) : c.run(), P.pause = c.pause.bind(c), P.resume = c.resume.bind(c), P.stop = P, P;
}
function Jn(e, t = 1 / 0, n) {
  if (t <= 0 || !st(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ We(e))
    Jn(e.value, t, n);
  else if (Fe(e))
    for (let r = 0; r < e.length; r++)
      Jn(e[r], t, n);
  else if (ia(e) || wr(e))
    e.forEach((r) => {
      Jn(r, t, n);
    });
  else if (nf(e)) {
    for (const r in e)
      Jn(e[r], t, n);
    for (const r of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, r) && Jn(e[r], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function wi(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (s) {
    Wa(s, t, n);
  }
}
function Sn(e, t, n, r) {
  if (He(e)) {
    const s = wi(e, t, n, r);
    return s && ef(s) && s.catch((i) => {
      Wa(i, t, n);
    }), s;
  }
  if (Fe(e)) {
    const s = [];
    for (let i = 0; i < e.length; i++)
      s.push(Sn(e[i], t, n, r));
    return s;
  }
}
function Wa(e, t, n, r = !0) {
  const s = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: a } = t && t.appContext.config || ct;
  if (t) {
    let o = t.parent;
    const l = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; o; ) {
      const c = o.ec;
      if (c) {
        for (let d = 0; d < c.length; d++)
          if (c[d](e, l, u) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      Fn(), wi(i, null, 10, [
        e,
        l,
        u
      ]), Ln();
      return;
    }
  }
  ov(e, n, s, r, a);
}
function ov(e, t, n, r = !0, s = !1) {
  if (s)
    throw e;
  console.error(e);
}
const jt = [];
let yn = -1;
const Mn = [];
let gr = null, hs = 0;
const Tf = /* @__PURE__ */ Promise.resolve();
let la = null;
function rt(e) {
  const t = la || Tf;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function lv(e) {
  let t = yn + 1, n = jt.length;
  for (; t < n; ) {
    const r = t + n >>> 1, s = jt[r], i = pi(s);
    i < e || i === e && s.flags & 2 ? t = r + 1 : n = r;
  }
  return t;
}
function Zl(e) {
  if (!(e.flags & 1)) {
    const t = pi(e), n = jt[jt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= pi(n) ? jt.push(e) : jt.splice(lv(t), 0, e), e.flags |= 1, Ef();
  }
}
function Ef() {
  la || (la = Tf.then($f));
}
function uv(e) {
  if (!Fe(e))
    gr && e.id === -1 ? gr.splice(hs + 1, 0, e) : e.flags & 1 || (Mn.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Mn.push(e[t]);
  Ef();
}
function Mf(e, t, n, r = yn + 1) {
  for (; r < jt.length; r++) {
    const s = jt[r];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid || t !== void 0 && !(s.id >= t))
        continue;
      jt.splice(r, 1), r = e ? r - 1 : yn, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Of(e, t, n = 0) {
  if (Mn.length) {
    let r = Mn, s = 0;
    if (t) {
      r = [];
      for (let a = 0; a < Mn.length; a++) {
        const o = Mn[a];
        (o.i !== void 0 ? !o.i || o.i.uid < n : t.has(o)) ? Mn[s++] = o : r.push(o);
      }
    }
    const i = [...new Set(r)].sort((a, o) => pi(a) - pi(o));
    if (Mn.length = s, gr) {
      for (let a = 0; a < i.length; a++)
        gr.push(i[a]);
      return;
    }
    for (gr = i, hs = 0; hs < gr.length; hs++) {
      const a = gr[hs];
      a.flags & 4 && (a.flags &= -2), a.flags & 8 || a(), a.flags &= -2;
    }
    gr = null, hs = 0;
  }
}
let Co = !1;
function cv(e, t) {
  if (Co) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(Mn);
  e(), Co = !0;
  try {
    Mf(void 0, t), Of(void 0, n, t);
  } finally {
    Co = !1;
  }
}
const pi = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function $f(e) {
  try {
    for (yn = 0; yn < jt.length; yn++) {
      const t = jt[yn];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), wi(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; yn < jt.length; yn++) {
      const t = jt[yn];
      t && (t.flags &= -2);
    }
    yn = -1, jt.length = 0, Of(), la = null, (jt.length || Mn.length) && $f();
  }
}
let Ot = null, Df = null;
function ua(e) {
  const t = Ot;
  return Ot = e, Df = e && e.type.__scopeId || null, t;
}
function re(e, t = Ot, n) {
  if (!t || e._n)
    return e;
  const r = (...s) => {
    r._d && pa(-1);
    const i = ua(t), a = er.length;
    let o;
    try {
      o = e(...s);
    } finally {
      for (let l = er.length; l > a; l--) nu();
      ua(i), r._d && pa(1);
    }
    return o;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function qf(e, t) {
  if (Ot === null)
    return e;
  const n = to(Ot), r = e.dirs || (e.dirs = []);
  for (let s = 0; s < t.length; s++) {
    let [i, a, o, l = ct] = t[s];
    i && (He(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Jn(a), r.push({
      dir: i,
      instance: n,
      value: a,
      oldValue: void 0,
      arg: o,
      modifiers: l
    }));
  }
  return e;
}
function qr(e, t, n, r) {
  const s = e.dirs, i = t && t.dirs;
  for (let a = 0; a < s.length; a++) {
    const o = s[a];
    i && (o.oldValue = i[a].value);
    let l = o.dir[r];
    l && (Fn(), Sn(l, n, 8, [
      e.el,
      o,
      e,
      t
    ]), Ln());
  }
}
function _s(e, t) {
  if (Nt) {
    let n = Nt.provides;
    const r = Nt.parent && Nt.parent.provides;
    r === n && (n = Nt.provides = Object.create(r)), n[e] = t;
  }
}
function Wt(e, t, n = !1) {
  const r = hn();
  if (r || Zr) {
    let s = Zr ? Zr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return n && He(t) ? t.call(r && r.proxy) : t;
  }
}
function dv() {
  return !!(hn() || Zr);
}
const fv = /* @__PURE__ */ Symbol.for("v-scx"), pv = () => Wt(fv);
function Zt(e, t) {
  return Xa(e, null, t);
}
function Bf(e, t) {
  return Xa(
    e,
    null,
    { flush: "post" }
  );
}
function Ae(e, t, n) {
  return Xa(e, t, n);
}
function Xa(e, t, n = ct) {
  const { immediate: r, deep: s, flush: i, once: a } = n, o = Dt({}, n), l = t && r || !t && i !== "post";
  let u;
  if (hi) {
    if (i === "sync") {
      const p = pv();
      u = p.__watcherHandles || (p.__watcherHandles = []);
    } else if (!l) {
      const p = () => {
      };
      return p.stop = Bn, p.resume = Bn, p.pause = Bn, p;
    }
  }
  const c = Nt;
  o.call = (p, y, g) => Sn(p, c, y, g);
  let d = !1;
  i === "post" ? o.scheduler = (p) => {
    p.i = c, Gt(p, c && c.suspense);
  } : i !== "sync" && (d = !0, o.scheduler = (p, y) => {
    y ? p() : Zl(p);
  }), o.augmentJob = (p) => {
    t && (p.flags |= 4), d && (p.flags |= 2, c && (p.id = c.uid, p.i = c));
  };
  const f = av(e, t, o);
  return hi && (u ? u.push(f) : l && f()), f;
}
function mv(e, t, n) {
  const r = this.proxy, s = ft(e) ? e.includes(".") ? Nf(r, e) : () => r[e] : e.bind(r, r);
  let i;
  He(t) ? i = t : (i = t.handler, n = t);
  const a = Pi(this), o = Xa(s, i.bind(r), n);
  return a(), o;
}
function Nf(e, t) {
  const n = t.split(".");
  return () => {
    let r = e;
    for (let s = 0; s < n.length && r; s++)
      r = r[n[s]];
    return r;
  };
}
const hr = /* @__PURE__ */ new WeakMap(), Ff = /* @__PURE__ */ Symbol("_vte"), Ya = (e) => e.__isTeleport, zr = (e) => e && (e.disabled || e.disabled === ""), hv = (e) => e && (e.defer || e.defer === ""), zu = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Ku = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, ol = (e, t) => {
  const n = e && e.to;
  return ft(n) ? t ? t(n) : null : n;
}, vv = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, r, s, i, a, o, l, u) {
    const {
      mc: c,
      pc: d,
      pbc: f,
      o: { insert: p, querySelector: y, createText: g, createComment: b, parentNode: P }
    } = u, I = zr(t.props);
    let { dynamicChildren: R } = t;
    const T = (O, M, z) => {
      O.shapeFlag & 16 && c(
        O.children,
        M,
        z,
        s,
        i,
        a,
        o,
        l
      );
    }, U = (O = t) => {
      const M = zr(O.props), z = O.target = ol(O.props, y), q = ll(z, O, g, p);
      z && (a !== "svg" && zu(z) ? a = "svg" : a !== "mathml" && Ku(z) && (a = "mathml"), s && s.isCE && (s.ce._teleportTargets || (s.ce._teleportTargets = /* @__PURE__ */ new Set())).add(z), M || (T(O, z, q), Ys(O, !1)));
    }, J = (O) => {
      const M = () => {
        if (hr.get(O) === M) {
          if (hr.delete(O), zr(O.props)) {
            const z = P(O.el) || n;
            T(O, z, O.anchor), Ys(O, !0);
          }
          U(O);
        }
      };
      hr.set(O, M), Gt(M, i);
    };
    if (e == null) {
      const O = t.el = g(""), M = t.anchor = g("");
      if (p(O, n, r), p(M, n, r), hv(t.props) || i && i.pendingBranch) {
        J(t);
        return;
      }
      I && (T(t, n, M), Ys(t, !0)), U();
    } else {
      t.el = e.el;
      const O = t.anchor = e.anchor, M = hr.get(e);
      if (M) {
        M.flags |= 8, hr.delete(e), J(t);
        return;
      }
      t.targetStart = e.targetStart;
      const z = t.target = e.target, q = t.targetAnchor = e.targetAnchor, K = zr(e.props), Y = K ? n : z, ie = K ? O : q;
      if (a === "svg" || zu(z) ? a = "svg" : (a === "mathml" || Ku(z)) && (a = "mathml"), R ? (f(
        e.dynamicChildren,
        R,
        Y,
        s,
        i,
        a,
        o
      ), tu(e, t, !0)) : l || d(
        e,
        t,
        Y,
        ie,
        s,
        i,
        a,
        o,
        !1
      ), I)
        K ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Di(
          t,
          n,
          O,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ae = ol(t.props, y);
        ae && (t.target = ae, Di(
          t,
          ae,
          null,
          u,
          0
        ));
      } else K && Di(
        t,
        z,
        q,
        u,
        1
      );
      Ys(t, I);
    }
  },
  remove(e, t, n, { um: r, o: { remove: s } }, i) {
    const {
      shapeFlag: a,
      children: o,
      anchor: l,
      targetStart: u,
      targetAnchor: c,
      target: d,
      props: f
    } = e, p = zr(f), y = i || !p, g = hr.get(e);
    if (g && (g.flags |= 8, hr.delete(e)), d && (s(u), s(c)), i && s(l), !g && (p || d) && a & 16)
      for (let b = 0; b < o.length; b++) {
        const P = o[b];
        r(
          P,
          t,
          n,
          y,
          !!P.dynamicChildren
        );
      }
  },
  move: Di,
  hydrate: gv
};
function Di(e, t, n, { o: { insert: r }, m: s }, i = 2) {
  i === 0 && (e.targetStart && r(e.targetStart, t, n), r(e.targetAnchor, t, n), n = e.targetAnchor);
  const { el: a, anchor: o, shapeFlag: l, children: u, props: c } = e, d = i === 2;
  if (d && r(a, t, n), !hr.has(e) && (!d || zr(c)) && l & 16)
    for (let f = 0; f < u.length; f++)
      s(
        u[f],
        t,
        n,
        2
      );
  d && r(o, t, n);
}
function gv(e, t, n, r, s, i, {
  o: { nextSibling: a, parentNode: o, querySelector: l, insert: u, createText: c }
}, d) {
  function f(b, P) {
    let I = P;
    for (; I; ) {
      if (I && I.nodeType === 8) {
        if (I.data === "teleport start anchor")
          t.targetStart = I;
        else if (I.data === "teleport anchor") {
          t.targetAnchor = I, b._lpa = t.targetAnchor && a(t.targetAnchor);
          break;
        }
      }
      I = a(I);
    }
  }
  function p(b, P) {
    P.anchor = d(
      a(b),
      P,
      o(b),
      n,
      r,
      s,
      i
    );
  }
  const y = t.target = ol(
    t.props,
    l
  ), g = zr(t.props);
  if (y) {
    const b = y._lpa || y.firstChild;
    t.shapeFlag & 16 && (g ? (p(e, t), f(y, b), t.targetAnchor || ll(
      y,
      t,
      c,
      u,
      // if target is the same as the main view, insert anchors before current node
      // to avoid hydrating mismatch
      o(e) === y ? e : null
    )) : (t.anchor = a(e), f(y, b), t.targetAnchor || ll(y, t, c, u), d(
      b && a(b),
      t,
      y,
      n,
      r,
      s,
      i
    ))), Ys(t, g);
  } else g && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = a(e));
  return t.anchor && a(t.anchor);
}
const Si = vv;
function Ys(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let r, s;
    for (t ? (r = e.el, s = e.anchor) : (r = e.targetStart, s = e.targetAnchor); r && r !== s; )
      r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
    n.ut();
  }
}
function ll(e, t, n, r, s = null) {
  const i = t.targetStart = n(""), a = t.targetAnchor = n("");
  return i[Ff] = a, e && (r(i, e, s), r(a, e, s)), a;
}
const ko = /* @__PURE__ */ Symbol("_leaveCb");
function yv(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== an) {
        t = n;
        break;
      }
  }
  return t;
}
function Lf(e) {
  if (!Jl(e))
    return Ya(e.type) && e.children ? yv(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && He(n.default))
      return n.default();
  }
}
function ca(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    ca(
      Ya(n.type) && Lf(n) || n,
      t
    );
  } else if (e.shapeFlag & 128)
    e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  else if (e.transition = t, e.type === ce && Fe(e.children)) {
    const n = Qf(e.children, !1);
    n && ca(n, t);
  }
}
function ul(e) {
  if (e.component)
    return ul(e.component.subTree);
  if (e.type === ce) {
    const t = Fe(e.children) && Qf(e.children, !1);
    return t ? ul(t) : void 0;
  }
  if (e.type !== an)
    return e;
}
// @__NO_SIDE_EFFECTS__
function $e(e, t) {
  return He(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Dt({ name: e.name }, t, { setup: e })
  ) : e;
}
function Sr() {
  const e = hn();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Vf(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Wu(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const da = /* @__PURE__ */ new WeakMap();
function ii(e, t, n, r, s = !1) {
  if (Fe(e)) {
    e.forEach(
      (g, b) => ii(
        g,
        t && (Fe(t) ? t[b] : t),
        n,
        r,
        s
      )
    );
    return;
  }
  if (Is(r) && !s) {
    r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && ii(e, t, n, r.component.subTree);
    return;
  }
  const i = r.shapeFlag & 4 ? to(r.component) : r.el, a = s ? null : i, { i: o, r: l } = e, u = t && t.r, c = o.refs === ct ? o.refs = {} : o.refs, d = o.setupState, f = /* @__PURE__ */ Qe(d), p = d === ct ? Qd : (g) => Wu(c, g) ? !1 : et(f, g), y = (g, b) => !(b && Wu(c, b));
  if (u != null && u !== l) {
    if (Xu(t), ft(u))
      c[u] = null, p(u) && (d[u] = null);
    else if (/* @__PURE__ */ We(u)) {
      const g = t;
      y(u, g.k) && (u.value = null), g.k && (c[g.k] = null);
    }
  }
  if (He(l))
    wi(l, o, 12, [a, c]);
  else {
    const g = ft(l), b = /* @__PURE__ */ We(l);
    if (g || b) {
      const P = () => {
        if (e.f) {
          const I = g ? p(l) ? d[l] : c[l] : y() || !e.k ? l.value : c[e.k];
          if (s)
            Fe(I) && jl(I, i);
          else if (Fe(I))
            I.includes(i) || I.push(i);
          else if (g)
            c[l] = [i], p(l) && (d[l] = c[l]);
          else {
            const R = [i];
            y(l, e.k) && (l.value = R), e.k && (c[e.k] = R);
          }
        } else g ? (c[l] = a, p(l) && (d[l] = a)) : b && (y(l, e.k) && (l.value = a), e.k && (c[e.k] = a));
      };
      if (a) {
        const I = () => {
          P(), da.delete(e);
        };
        I.id = -1, da.set(e, I), Gt(I, n);
      } else
        Xu(e), P();
    }
  }
}
function Xu(e) {
  const t = da.get(e);
  t && (t.flags |= 8, da.delete(e));
}
Ba().requestIdleCallback;
Ba().cancelIdleCallback;
const Is = (e) => !!e.type.__asyncLoader, Jl = (e) => e.type.__isKeepAlive;
function Os(e, t) {
  Uf(e, "a", t);
}
function xr(e, t) {
  Uf(e, "da", t);
}
function Uf(e, t, n = Nt) {
  const r = e.__wdc || (e.__wdc = () => {
    let s = n;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return e();
  });
  if (Za(t, r, n), n) {
    let s = n.parent;
    for (; s && s.parent; )
      Jl(s.parent.vnode) && bv(r, t, n, s), s = s.parent;
  }
}
function bv(e, t, n, r) {
  const s = Za(
    t,
    e,
    r,
    !0
    /* prepend */
  );
  Er(() => {
    jl(r[t], s);
  }, n);
}
function Za(e, t, n = Nt, r = !1) {
  if (n) {
    const s = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...a) => {
      Fn();
      const o = Pi(n), l = Sn(t, n, e, a);
      return o(), Ln(), l;
    });
    return r ? s.unshift(i) : s.push(i), i;
  }
}
const ir = (e) => (t, n = Nt) => {
  (!hi || e === "sp") && Za(e, (...r) => t(...r), n);
}, _v = ir("bm"), It = ir("m"), Iv = ir(
  "bu"
), Gf = ir("u"), Jt = ir(
  "bum"
), Er = ir("um"), wv = ir(
  "sp"
), Sv = ir("rtg"), Pv = ir("rtc");
function xv(e, t = Nt) {
  Za("ec", e, t);
}
const Hf = "components";
function Ja(e, t) {
  return zf(Hf, e, !0, t) || e;
}
const jf = /* @__PURE__ */ Symbol.for("v-ndc");
function $s(e) {
  return ft(e) ? zf(Hf, e, !1) || e : e || jf;
}
function zf(e, t, n = !0, r = !1) {
  const s = Ot || Nt;
  if (s) {
    const i = s.type;
    {
      const o = lg(
        i,
        !1
      );
      if (o && (o === t || o === $t(t) || o === qa($t(t))))
        return i;
    }
    const a = (
      // local registration
      // check instance[type] first which is resolved for options API
      Yu(s[e] || i[e], t) || // global registration
      Yu(s.appContext[e], t)
    );
    return !a && r ? i : a;
  }
}
function Yu(e, t) {
  return e && (e[t] || e[$t(t)] || e[qa($t(t))]);
}
function De(e, t, n, r) {
  let s;
  const i = n, a = Fe(e);
  if (a || ft(e)) {
    const o = a && /* @__PURE__ */ Nn(e);
    let l = !1, u = !1;
    o && (l = !/* @__PURE__ */ tn(e), u = /* @__PURE__ */ Vn(e), e = Ua(e)), s = new Array(e.length);
    for (let c = 0, d = e.length; c < d; c++)
      s[c] = t(
        l ? u ? Pr(mn(e[c])) : mn(e[c]) : e[c],
        c,
        void 0,
        i
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      s = [];
    else {
      s = new Array(e);
      for (let o = 0; o < e; o++)
        s[o] = t(o + 1, o, void 0, i);
    }
  else if (st(e))
    if (e[Symbol.iterator])
      s = Array.from(
        e,
        (o, l) => t(o, l, void 0, i)
      );
    else {
      const o = Object.keys(e);
      s = new Array(o.length);
      for (let l = 0, u = o.length; l < u; l++) {
        const c = o[l];
        s[l] = t(e[c], c, l, i);
      }
    }
  else
    s = [];
  return s;
}
function Oe(e, t, n, r, s, i) {
  if (n == null && (n = {}), Ot.ce || Ot.parent && Is(Ot.parent) && Ot.parent.ce) {
    const u = n, c = Object.keys(u).length > 0;
    return t !== "default" && (u.name = t), v(), ye(
      ce,
      null,
      [oe("slot", u, r)],
      c ? -2 : 64
    );
  }
  let a = e[t];
  a && a._c && (a._d = !1);
  const o = er.length;
  v();
  let l;
  try {
    const u = a && Kf(a(n)), c = n.key || i || // slot content array of a dynamic conditional slot may have a branch
    // key attached in the `createSlots` helper, respect that
    u && u.key;
    l = ye(
      ce,
      {
        key: (c && !rn(c) ? c : `_${t}`) + // #7256 force differentiate fallback content from actual content
        (!u && r ? "_fb" : "")
      },
      u || (r ? r() : []),
      u && e._ === 1 ? 64 : -2
    );
  } catch (u) {
    for (let c = er.length; c > o; c--) nu();
    throw u;
  } finally {
    a && a._c && (a._d = !0);
  }
  return !s && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function Kf(e) {
  return e.some((t) => ks(t) ? !(t.type === an || t.type === ce && !Kf(t.children)) : !0) ? e : null;
}
function Cv(e, t) {
  const n = {};
  for (const r in e)
    n[ni(r)] = e[r];
  return n;
}
const cl = (e) => e ? mp(e) ? to(e) : cl(e.parent) : null, ai = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Dt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => cl(e.parent),
    $root: (e) => cl(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Yf(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Zl(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = rt.bind(e.proxy)),
    $watch: (e) => mv.bind(e)
  })
), Ao = (e, t) => e !== ct && !e.__isScriptSetup && et(e, t), kv = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: s, props: i, accessCache: a, type: o, appContext: l } = e;
    if (t[0] !== "$") {
      const f = a[t];
      if (f !== void 0)
        switch (f) {
          case 1:
            return r[t];
          case 2:
            return s[t];
          case 4:
            return n[t];
          case 3:
            return i[t];
        }
      else {
        if (Ao(r, t))
          return a[t] = 1, r[t];
        if (s !== ct && et(s, t))
          return a[t] = 2, s[t];
        if (et(i, t))
          return a[t] = 3, i[t];
        if (n !== ct && et(n, t))
          return a[t] = 4, n[t];
        fl && (a[t] = 0);
      }
    }
    const u = ai[t];
    let c, d;
    if (u)
      return t === "$attrs" && Bt(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (c = o.__cssModules) && (c = c[t])
    )
      return c;
    if (n !== ct && et(n, t))
      return a[t] = 4, n[t];
    if (
      // global properties
      d = l.config.globalProperties, et(d, t)
    )
      return d[t];
  },
  set({ _: e }, t, n) {
    const { data: r, setupState: s, ctx: i } = e;
    return Ao(s, t) ? (s[t] = n, !0) : r !== ct && et(r, t) ? (r[t] = n, !0) : et(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: s, props: i, type: a }
  }, o) {
    let l;
    return !!(n[o] || e !== ct && o[0] !== "$" && et(e, o) || Ao(t, o) || et(i, o) || et(r, o) || et(ai, o) || et(s.config.globalProperties, o) || (l = a.__cssModules) && l[o]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : et(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Av() {
  return Rv().attrs;
}
function Rv(e) {
  const t = hn();
  return t.setupContext || (t.setupContext = vp(t));
}
function dl(e) {
  return Fe(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Wf(e, t) {
  const n = dl(e);
  for (const r in t) {
    if (r.startsWith("__skip")) continue;
    let s = n[r];
    s ? Fe(s) || He(s) ? s = n[r] = { type: s, default: t[r] } : s.default = t[r] : s === null && (s = n[r] = { default: t[r] }), s && t[`__skip_${r}`] && (s.skipFactory = !0);
  }
  return n;
}
let fl = !0;
function Tv(e) {
  const t = Yf(e), n = e.proxy, r = e.ctx;
  fl = !1, t.beforeCreate && Zu(t.beforeCreate, e, "bc");
  const {
    // state
    data: s,
    computed: i,
    methods: a,
    watch: o,
    provide: l,
    inject: u,
    // lifecycle
    created: c,
    beforeMount: d,
    mounted: f,
    beforeUpdate: p,
    updated: y,
    activated: g,
    deactivated: b,
    beforeDestroy: P,
    beforeUnmount: I,
    destroyed: R,
    unmounted: T,
    render: U,
    renderTracked: J,
    renderTriggered: O,
    errorCaptured: M,
    serverPrefetch: z,
    // public API
    expose: q,
    inheritAttrs: K,
    // assets
    components: Y,
    directives: ie,
    filters: ae
  } = t;
  if (u && Ev(u, r, null), a)
    for (const E in a) {
      const X = a[E];
      He(X) && (r[E] = X.bind(n));
    }
  if (s) {
    const E = s.call(n, n);
    st(E) && (e.data = /* @__PURE__ */ Yt(E));
  }
  if (fl = !0, i)
    for (const E in i) {
      const X = i[E], _e = He(X) ? X.bind(n, n) : He(X.get) ? X.get.bind(n, n) : Bn, de = !He(X) && He(X.set) ? X.set.bind(n) : Bn, Be = x({
        get: _e,
        set: de
      });
      Object.defineProperty(r, E, {
        enumerable: !0,
        configurable: !0,
        get: () => Be.value,
        set: (Ie) => Be.value = Ie
      });
    }
  if (o)
    for (const E in o)
      Xf(o[E], r, n, E);
  if (l) {
    const E = He(l) ? l.call(n) : l;
    Reflect.ownKeys(E).forEach((X) => {
      _s(X, E[X]);
    });
  }
  c && Zu(c, e, "c");
  function D(E, X) {
    Fe(X) ? X.forEach((_e) => E(_e.bind(n))) : X && E(X.bind(n));
  }
  if (D(_v, d), D(It, f), D(Iv, p), D(Gf, y), D(Os, g), D(xr, b), D(xv, M), D(Pv, J), D(Sv, O), D(Jt, I), D(Er, T), D(wv, z), Fe(q))
    if (q.length) {
      const E = e.exposed || (e.exposed = {});
      q.forEach((X) => {
        Object.defineProperty(E, X, {
          get: () => n[X],
          set: (_e) => n[X] = _e,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  U && e.render === Bn && (e.render = U), K != null && (e.inheritAttrs = K), Y && (e.components = Y), ie && (e.directives = ie), z && Vf(e);
}
function Ev(e, t, n = Bn) {
  Fe(e) && (e = pl(e));
  for (const r in e) {
    const s = e[r];
    let i;
    st(s) ? "default" in s ? i = Wt(
      s.from || r,
      s.default,
      !0
    ) : i = Wt(s.from || r) : i = Wt(s), /* @__PURE__ */ We(i) ? Object.defineProperty(t, r, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (a) => i.value = a
    }) : t[r] = i;
  }
}
function Zu(e, t, n) {
  Sn(
    Fe(e) ? e.map((r) => r.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Xf(e, t, n, r) {
  let s = r.includes(".") ? Nf(n, r) : () => n[r];
  if (ft(e)) {
    const i = t[e];
    He(i) && Ae(s, i);
  } else if (He(e))
    Ae(s, e.bind(n));
  else if (st(e))
    if (Fe(e))
      e.forEach((i) => Xf(i, t, n, r));
    else {
      const i = He(e.handler) ? e.handler.bind(n) : t[e.handler];
      He(i) && Ae(s, i, e);
    }
}
function Yf(e) {
  const t = e.type, { mixins: n, extends: r } = t, {
    mixins: s,
    optionsCache: i,
    config: { optionMergeStrategies: a }
  } = e.appContext, o = i.get(t);
  let l;
  return o ? l = o : !s.length && !n && !r ? l = t : (l = {}, s.length && s.forEach(
    (u) => fa(l, u, a, !0)
  ), fa(l, t, a)), st(t) && i.set(t, l), l;
}
function fa(e, t, n, r = !1) {
  const { mixins: s, extends: i } = t;
  i && fa(e, i, n, !0), s && s.forEach(
    (a) => fa(e, a, n, !0)
  );
  for (const a in t)
    if (!(r && a === "expose")) {
      const o = Mv[a] || n && n[a];
      e[a] = o ? o(e[a], t[a]) : t[a];
    }
  return e;
}
const Mv = {
  data: Ju,
  props: Qu,
  emits: Qu,
  // objects
  methods: Zs,
  computed: Zs,
  // lifecycle
  beforeCreate: Ut,
  created: Ut,
  beforeMount: Ut,
  mounted: Ut,
  beforeUpdate: Ut,
  updated: Ut,
  beforeDestroy: Ut,
  beforeUnmount: Ut,
  destroyed: Ut,
  unmounted: Ut,
  activated: Ut,
  deactivated: Ut,
  errorCaptured: Ut,
  serverPrefetch: Ut,
  // assets
  components: Zs,
  directives: Zs,
  // watch
  watch: $v,
  // provide / inject
  provide: Ju,
  inject: Ov
};
function Ju(e, t) {
  return t ? e ? function() {
    return Dt(
      He(e) ? e.call(this, this) : e,
      He(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Ov(e, t) {
  return Zs(pl(e), pl(t));
}
function pl(e) {
  if (Fe(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Ut(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Zs(e, t) {
  return e ? Dt(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Qu(e, t) {
  return e ? Fe(e) && Fe(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Dt(
    /* @__PURE__ */ Object.create(null),
    dl(e),
    dl(t ?? {})
  ) : t;
}
function $v(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Dt(/* @__PURE__ */ Object.create(null), e);
  for (const r in t)
    n[r] = Ut(e[r], t[r]);
  return n;
}
function Zf() {
  return {
    app: null,
    config: {
      isNativeTag: Qd,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let Dv = 0;
function qv(e, t) {
  return function(r, s = null) {
    He(r) || (r = Dt({}, r)), s != null && !st(s) && (s = null);
    const i = Zf(), a = /* @__PURE__ */ new WeakSet(), o = [];
    let l = !1;
    const u = i.app = {
      _uid: Dv++,
      _component: r,
      _props: s,
      _container: null,
      _context: i,
      _instance: null,
      version: fg,
      get config() {
        return i.config;
      },
      set config(c) {
      },
      use(c, ...d) {
        return a.has(c) || (c && He(c.install) ? (a.add(c), c.install(u, ...d)) : He(c) && (a.add(c), c(u, ...d))), u;
      },
      mixin(c) {
        return i.mixins.includes(c) || i.mixins.push(c), u;
      },
      component(c, d) {
        return d ? (i.components[c] = d, u) : i.components[c];
      },
      directive(c, d) {
        return d ? (i.directives[c] = d, u) : i.directives[c];
      },
      mount(c, d, f) {
        if (!l) {
          const p = u._ceVNode || oe(r, s);
          return p.appContext = i, f === !0 ? f = "svg" : f === !1 && (f = void 0), e(p, c, f), l = !0, u._container = c, c.__vue_app__ = u, to(p.component);
        }
      },
      onUnmount(c) {
        o.push(c);
      },
      unmount() {
        l && (Sn(
          o,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(c, d) {
        return i.provides[c] = d, u;
      },
      runWithContext(c) {
        const d = Zr;
        Zr = u;
        try {
          return c();
        } finally {
          Zr = d;
        }
      }
    };
    return u;
  };
}
let Zr = null;
const Bv = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${$t(t)}Modifiers`] || e[`${Tr(t)}Modifiers`];
function Nv(e, t, ...n) {
  if (e.isUnmounted) return;
  const r = e.vnode.props || ct;
  let s = n;
  const i = t.startsWith("update:"), a = i && Bv(r, t.slice(7));
  a && (a.trim && (s = n.map((c) => ft(c) ? c.trim() : c)), a.number && (s = s.map(zl)));
  let o, l = r[o = ni(t)] || // also try camelCase event handler (#2249)
  r[o = ni($t(t))];
  !l && i && (l = r[o = ni(Tr(t))]), l && Sn(
    l,
    e,
    6,
    s
  );
  const u = r[o + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, Sn(
      u,
      e,
      6,
      s
    );
  }
}
const Fv = /* @__PURE__ */ new WeakMap();
function Jf(e, t, n = !1) {
  const r = n ? Fv : t.emitsCache, s = r.get(e);
  if (s !== void 0)
    return s;
  const i = e.emits;
  let a = {}, o = !1;
  if (!He(e)) {
    const l = (u) => {
      const c = Jf(u, t, !0);
      c && (o = !0, Dt(a, c));
    };
    !n && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !i && !o ? (st(e) && r.set(e, null), null) : (Fe(i) ? i.forEach((l) => a[l] = null) : Dt(a, i), st(e) && r.set(e, a), a);
}
function Qa(e, t) {
  return !e || !Ma(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), et(e, t[0].toLowerCase() + t.slice(1)) || et(e, Tr(t)) || et(e, t));
}
function ec(e) {
  const {
    type: t,
    vnode: n,
    proxy: r,
    withProxy: s,
    propsOptions: [i],
    slots: a,
    attrs: o,
    emit: l,
    render: u,
    renderCache: c,
    props: d,
    data: f,
    setupState: p,
    ctx: y,
    inheritAttrs: g
  } = e, b = ua(e);
  let P, I;
  try {
    if (n.shapeFlag & 4) {
      const T = s || r, U = T;
      P = On(
        u.call(
          U,
          T,
          c,
          d,
          p,
          f,
          y
        )
      ), I = o;
    } else {
      const T = t;
      P = On(
        T.length > 1 ? T(
          d,
          { attrs: o, slots: a, emit: l }
        ) : T(
          d,
          null
        )
      ), I = t.props ? o : Lv(o);
    }
  } catch (T) {
    er.length = 0, Wa(T, e, 1), P = oe(an);
  }
  let R = P;
  if (I && g !== !1) {
    const T = Object.keys(I), { shapeFlag: U } = R;
    T.length && U & 7 && (i && T.some(Oa) && (I = Vv(
      I,
      i
    )), R = ts(R, I, !1, !0));
  }
  if (n.dirs && (R = ts(R, null, !1, !0), R.dirs = R.dirs ? R.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const T = Ya(R.type) && Lf(R) || R;
    ca(T, n.transition);
  }
  return P = R, ua(b), P;
}
function Qf(e, t = !0) {
  let n;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    if (ks(s)) {
      if (s.type !== an || s.children === "v-if") {
        if (n)
          return;
        n = s;
      }
    } else
      return;
  }
  return n;
}
const Lv = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Ma(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Vv = (e, t) => {
  const n = {};
  for (const r in e)
    (!Oa(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
  return n;
};
function Uv(e, t, n) {
  const { props: r, children: s, component: i } = e, { props: a, children: o, patchFlag: l } = t, u = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return r ? tc(r, a, u) : !!a;
    if (l & 8) {
      const c = t.dynamicProps;
      for (let d = 0; d < c.length; d++) {
        const f = c[d];
        if (ep(a, r, f) && !Qa(u, f))
          return !0;
      }
    }
  } else
    return (s || o) && (!o || !o.$stable) ? !0 : r === a ? !1 : r ? a ? tc(r, a, u) : !0 : !!a;
  return !1;
}
function tc(e, t, n) {
  const r = Object.keys(t);
  if (r.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < r.length; s++) {
    const i = r[s];
    if (!et(e, i) || ep(t, e, i) && !Qa(n, i))
      return !0;
  }
  return !1;
}
function ep(e, t, n) {
  const r = e[n], s = t[n];
  return n === "style" && st(r) && st(s) ? !Na(r, s) : r !== s;
}
function Gv({ vnode: e, parent: t, suspense: n }, r) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.suspense.vnode.el = s.el = r, e = s), s === e)
      (e = t.vnode).el = r, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = r);
}
const tp = {}, np = () => Object.create(tp), rp = (e) => Object.getPrototypeOf(e) === tp;
function Hv(e, t, n, r = !1) {
  const s = {}, i = np();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), sp(e, t, s, i);
  for (const a in e.propsOptions[0])
    a in s || (s[a] = void 0);
  n ? e.props = r ? s : /* @__PURE__ */ Cf(s) : e.type.props ? e.props = s : e.props = i, e.attrs = i;
}
function jv(e, t, n, r) {
  const {
    props: s,
    attrs: i,
    vnode: { patchFlag: a }
  } = e, o = /* @__PURE__ */ Qe(s), [l] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (r || a > 0) && !(a & 16)
  ) {
    if (a & 8) {
      const c = e.vnode.dynamicProps;
      for (let d = 0; d < c.length; d++) {
        let f = c[d];
        if (Qa(e.emitsOptions, f))
          continue;
        const p = t[f];
        if (l)
          if (et(i, f))
            p !== i[f] && (i[f] = p, u = !0);
          else {
            const y = $t(f);
            s[y] = ml(
              l,
              o,
              y,
              p,
              e,
              !1
            );
          }
        else
          p !== i[f] && (i[f] = p, u = !0);
      }
    }
  } else {
    sp(e, t, s, i) && (u = !0);
    let c;
    for (const d in o)
      (!t || // for camelCase
      !et(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = Tr(d)) === d || !et(t, c))) && (l ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[c] !== void 0) && (s[d] = ml(
        l,
        o,
        d,
        void 0,
        e,
        !0
      )) : delete s[d]);
    if (i !== o)
      for (const d in i)
        (!t || !et(t, d)) && (delete i[d], u = !0);
  }
  u && Zn(e.attrs, "set", "");
}
function sp(e, t, n, r) {
  const [s, i] = e.propsOptions;
  let a = !1, o;
  if (t)
    for (let l in t) {
      if (ti(l))
        continue;
      const u = t[l];
      let c;
      s && et(s, c = $t(l)) ? !i || !i.includes(c) ? n[c] = u : (o || (o = {}))[c] = u : Qa(e.emitsOptions, l) || (!(l in r) || u !== r[l]) && (r[l] = u, a = !0);
    }
  if (i) {
    const l = /* @__PURE__ */ Qe(n), u = o || ct;
    for (let c = 0; c < i.length; c++) {
      const d = i[c];
      n[d] = ml(
        s,
        l,
        d,
        u[d],
        e,
        !et(u, d)
      );
    }
  }
  return a;
}
function ml(e, t, n, r, s, i) {
  const a = e[n];
  if (a != null) {
    const o = et(a, "default");
    if (o && r === void 0) {
      const l = a.default;
      if (a.type !== Function && !a.skipFactory && He(l)) {
        const { propsDefaults: u } = s;
        if (n in u)
          r = u[n];
        else {
          const c = Pi(s);
          r = u[n] = l.call(
            null,
            t
          ), c();
        }
      } else
        r = l;
      s.ce && s.ce._setProp(n, r);
    }
    a[
      0
      /* shouldCast */
    ] && (i && !o ? r = !1 : a[
      1
      /* shouldCastTrue */
    ] && (r === "" || r === Tr(n)) && (r = !0));
  }
  return r;
}
const zv = /* @__PURE__ */ new WeakMap();
function ip(e, t, n = !1) {
  const r = n ? zv : t.propsCache, s = r.get(e);
  if (s)
    return s;
  const i = e.props, a = {}, o = [];
  let l = !1;
  if (!He(e)) {
    const c = (d) => {
      l = !0;
      const [f, p] = ip(d, t, !0);
      Dt(a, f), p && o.push(...p);
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !l)
    return st(e) && r.set(e, Kr), Kr;
  if (Fe(i))
    for (let c = 0; c < i.length; c++) {
      const d = $t(i[c]);
      nc(d) && (a[d] = ct);
    }
  else if (i)
    for (const c in i) {
      const d = $t(c);
      if (nc(d)) {
        const f = i[c], p = a[d] = Fe(f) || He(f) ? { type: f } : Dt({}, f), y = p.type;
        let g = !1, b = !0;
        if (Fe(y))
          for (let P = 0; P < y.length; ++P) {
            const I = y[P], R = He(I) && I.name;
            if (R === "Boolean") {
              g = !0;
              break;
            } else R === "String" && (b = !1);
          }
        else
          g = He(y) && y.name === "Boolean";
        p[
          0
          /* shouldCast */
        ] = g, p[
          1
          /* shouldCastTrue */
        ] = b, (g || et(p, "default")) && o.push(d);
      }
    }
  const u = [a, o];
  return st(e) && r.set(e, u), u;
}
function nc(e) {
  return e[0] !== "$" && !ti(e);
}
const Ql = (e) => e === "_" || e === "_ctx" || e === "$stable", eu = (e) => Fe(e) ? e.map(On) : [On(e)], Kv = (e, t, n) => {
  if (t._n)
    return t;
  const r = re((...s) => eu(t(...s)), n);
  return r._c = !1, r;
}, ap = (e, t, n) => {
  const r = e._ctx;
  for (const s in e) {
    if (Ql(s)) continue;
    const i = e[s];
    if (He(i))
      t[s] = Kv(s, i, r);
    else if (i != null) {
      const a = eu(i);
      t[s] = () => a;
    }
  }
}, op = (e, t) => {
  const n = eu(t);
  e.slots.default = () => n;
}, lp = (e, t, n) => {
  for (const r in t)
    (n || !Ql(r)) && (e[r] = t[r]);
}, Wv = (e, t, n) => {
  const r = e.slots = np();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (lp(r, t, n), n && rf(r, "_", s, !0)) : ap(t, r);
  } else t && op(e, t);
}, Xv = (e, t, n) => {
  const { vnode: r, slots: s } = e;
  let i = !0, a = ct;
  if (r.shapeFlag & 32) {
    const o = t._;
    o ? n && o === 1 ? i = !1 : lp(s, t, n) : (i = !t.$stable, ap(t, s)), a = t;
  } else t && (op(e, t), a = { default: 1 });
  if (i)
    for (const o in s)
      !Ql(o) && a[o] == null && delete s[o];
}, Gt = eg;
function Yv(e) {
  return Zv(e);
}
function Zv(e, t) {
  const n = Ba();
  n.__VUE__ = !0;
  const {
    insert: r,
    remove: s,
    patchProp: i,
    createElement: a,
    createText: o,
    createComment: l,
    setText: u,
    setElementText: c,
    parentNode: d,
    nextSibling: f,
    setScopeId: p = Bn,
    insertStaticContent: y
  } = e, g = (_, w, C, A = null, L = null, W = null, le = void 0, pe = null, me = !!w.dynamicChildren) => {
    if (_ === w)
      return;
    _ && !Hs(_, w) && (A = G(_), Ie(_, L, W, !0), _ = null), w.patchFlag === -2 && (me = !1, w.dynamicChildren = null), w.dynamicChildren && _ && _.dynamicChildren && _.dynamicChildren.hasOnce && (w.dynamicChildren === Kr && (w.dynamicChildren = []), w.dynamicChildren.hasOnce = !0);
    const { type: ne, ref: Ce, shapeFlag: be } = w;
    switch (ne) {
      case eo:
        b(_, w, C, A);
        break;
      case an:
        P(_, w, C, A);
        break;
      case To:
        _ == null && I(w, C, A, le);
        break;
      case ce:
        Y(
          _,
          w,
          C,
          A,
          L,
          W,
          le,
          pe,
          me
        );
        break;
      default:
        be & 1 ? U(
          _,
          w,
          C,
          A,
          L,
          W,
          le,
          pe,
          me
        ) : be & 6 ? ie(
          _,
          w,
          C,
          A,
          L,
          W,
          le,
          pe,
          me
        ) : (be & 64 || be & 128) && ne.process(
          _,
          w,
          C,
          A,
          L,
          W,
          le,
          pe,
          me,
          se
        );
    }
    Ce != null && L ? ii(Ce, _ && _.ref, W, w || _, !w) : Ce == null && _ && _.ref != null && ii(_.ref, null, W, _, !0);
  }, b = (_, w, C, A) => {
    if (_ == null)
      r(
        w.el = o(w.children),
        C,
        A
      );
    else {
      const L = w.el = _.el;
      w.children !== _.children && u(L, w.children);
    }
  }, P = (_, w, C, A) => {
    _ == null ? r(
      w.el = l(w.children || ""),
      C,
      A
    ) : w.el = _.el;
  }, I = (_, w, C, A) => {
    [_.el, _.anchor] = y(
      _.children,
      w,
      C,
      A,
      _.el,
      _.anchor
    );
  }, R = ({ el: _, anchor: w }, C, A) => {
    let L;
    for (; _ && _ !== w; )
      L = f(_), r(_, C, A), _ = L;
    r(w, C, A);
  }, T = ({ el: _, anchor: w }) => {
    let C;
    for (; _ && _ !== w; )
      C = f(_), s(_), _ = C;
    s(w);
  }, U = (_, w, C, A, L, W, le, pe, me) => {
    if (w.type === "svg" ? le = "svg" : w.type === "math" && (le = "mathml"), _ == null)
      J(
        w,
        C,
        A,
        L,
        W,
        le,
        pe,
        me
      );
    else {
      const ne = _.el && _.el._isVueCE ? _.el : null;
      try {
        ne && ne._beginPatch(), z(
          _,
          w,
          L,
          W,
          le,
          pe,
          me
        );
      } finally {
        ne && ne._endPatch();
      }
    }
  }, J = (_, w, C, A, L, W, le, pe) => {
    let me, ne;
    const { props: Ce, shapeFlag: be, transition: Re, dirs: Se } = _;
    if (me = _.el = a(
      _.type,
      W,
      Ce && Ce.is,
      Ce
    ), be & 8 ? c(me, _.children) : be & 16 && M(
      _.children,
      me,
      null,
      A,
      L,
      Ro(_, W),
      le,
      pe
    ), Se && qr(_, null, A, "created"), O(me, _, _.scopeId, le, A), Ce) {
      for (const je in Ce)
        je !== "value" && !ti(je) && i(me, je, null, Ce[je], W, A);
      "value" in Ce && i(me, "value", null, Ce.value, W), (ne = Ce.onVnodeBeforeMount) && An(ne, A, _);
    }
    Se && qr(_, null, A, "beforeMount");
    const Le = Jv(L, Re);
    Le && Re.beforeEnter(me), r(me, w, C), ((ne = Ce && Ce.onVnodeMounted) || Le || Se) && Gt(() => {
      try {
        ne && An(ne, A, _), Le && Re.enter(me), Se && qr(_, null, A, "mounted");
      } finally {
      }
    }, L);
  }, O = (_, w, C, A, L) => {
    if (C && p(_, C), A)
      for (let W = 0; W < A.length; W++)
        p(_, A[W]);
    if (L) {
      let W = L.subTree;
      if (w === W || cp(W.type) && (W.ssContent === w || W.ssFallback === w)) {
        const le = L.vnode;
        O(
          _,
          le,
          le.scopeId,
          le.slotScopeIds,
          L.parent
        );
      }
    }
  }, M = (_, w, C, A, L, W, le, pe, me = 0) => {
    for (let ne = me; ne < _.length; ne++) {
      const Ce = _[ne] = pe ? Yn(_[ne]) : On(_[ne]);
      g(
        null,
        Ce,
        w,
        C,
        A,
        L,
        W,
        le,
        pe
      );
    }
  }, z = (_, w, C, A, L, W, le) => {
    const pe = w.el = _.el;
    let { patchFlag: me, dynamicChildren: ne, dirs: Ce } = w;
    me |= _.patchFlag & 16;
    const be = _.props || ct, Re = w.props || ct;
    let Se;
    if (C && Br(C, !1), (Se = Re.onVnodeBeforeUpdate) && An(Se, C, w, _), Ce && qr(w, _, C, "beforeUpdate"), C && Br(C, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    ne && (!_.dynamicChildren || _.dynamicChildren.length !== ne.length) && (me = 0, le = !1, ne = null), (be.innerHTML && Re.innerHTML == null || be.textContent && Re.textContent == null) && c(pe, ""), ne ? q(
      _.dynamicChildren,
      ne,
      pe,
      C,
      A,
      Ro(w, L),
      W
    ) : le || X(
      _,
      w,
      pe,
      null,
      C,
      A,
      Ro(w, L),
      W,
      !1
    ), me > 0) {
      if (me & 16)
        K(pe, be, Re, C, L);
      else if (me & 2 && be.class !== Re.class && i(pe, "class", null, Re.class, L), me & 4 && i(pe, "style", be.style, Re.style, L), me & 8) {
        const Le = w.dynamicProps;
        for (let je = 0; je < Le.length; je++) {
          const ze = Le[je], Je = be[ze], ot = Re[ze];
          (ot !== Je || ze === "value") && i(pe, ze, Je, ot, L, C);
        }
      }
      me & 1 && _.children !== w.children && c(pe, w.children);
    } else !le && ne == null && K(pe, be, Re, C, L);
    ((Se = Re.onVnodeUpdated) || Ce) && Gt(() => {
      Se && An(Se, C, w, _), Ce && qr(w, _, C, "updated");
    }, A);
  }, q = (_, w, C, A, L, W, le) => {
    for (let pe = 0; pe < w.length; pe++) {
      const me = _[pe], ne = w[pe], Ce = me.el || hl(me), be = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        Ce && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (me.type === ce || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Hs(me, ne) || // - In the case of a component, it could contain anything.
        me.shapeFlag & 198) ? d(Ce) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          C
        )
      );
      g(
        me,
        ne,
        be,
        null,
        A,
        L,
        W,
        le,
        !0
      );
    }
  }, K = (_, w, C, A, L) => {
    if (w !== C) {
      if (w !== ct)
        for (const W in w)
          !ti(W) && !(W in C) && i(
            _,
            W,
            w[W],
            null,
            L,
            A
          );
      for (const W in C) {
        if (ti(W)) continue;
        const le = C[W], pe = w[W];
        le !== pe && W !== "value" && i(_, W, pe, le, L, A);
      }
      "value" in C && i(_, "value", w.value, C.value, L);
    }
  }, Y = (_, w, C, A, L, W, le, pe, me) => {
    const ne = w.el = _ ? _.el : o(""), Ce = w.anchor = _ ? _.anchor : o("");
    let { patchFlag: be, dynamicChildren: Re, slotScopeIds: Se } = w;
    Se && (pe = pe ? pe.concat(Se) : Se), _ == null ? (r(ne, C, A), r(Ce, C, A), M(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      w.children || [],
      C,
      Ce,
      L,
      W,
      le,
      pe,
      me
    )) : be > 0 && be & 64 && Re && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    _.dynamicChildren && _.dynamicChildren.length === Re.length ? (q(
      _.dynamicChildren,
      Re,
      C,
      L,
      W,
      le,
      pe
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (w.key != null || L && w === L.subTree) && tu(
      _,
      w,
      !0
      /* shallow */
    )) : X(
      _,
      w,
      C,
      Ce,
      L,
      W,
      le,
      pe,
      me
    );
  }, ie = (_, w, C, A, L, W, le, pe, me) => {
    w.slotScopeIds = pe, _ == null ? w.shapeFlag & 512 ? L.ctx.activate(
      w,
      C,
      A,
      le,
      me
    ) : ae(
      w,
      C,
      A,
      L,
      W,
      le,
      me
    ) : k(_, w, me);
  }, ae = (_, w, C, A, L, W, le) => {
    const pe = _.component = sg(
      _,
      A,
      L
    );
    if (Jl(_) && (pe.ctx.renderer = se), ig(pe, !1, le), pe.asyncDep) {
      if (L && L.registerDep(
        pe,
        D,
        le,
        W
      ), !_.el) {
        const me = pe.subTree = oe(an);
        P(null, me, w, C), _.placeholder = me.el;
      }
    } else
      D(
        pe,
        _,
        w,
        C,
        L,
        W,
        le
      );
  }, k = (_, w, C) => {
    const A = w.component = _.component;
    if (Uv(_, w, C))
      if (A.asyncDep && !A.asyncResolved) {
        w.el = _.el, w.placeholder = _.placeholder, E(A, w, C);
        return;
      } else
        A.next = w, A.update();
    else
      w.el = _.el, w.placeholder = _.placeholder, A.vnode = w;
  }, D = (_, w, C, A, L, W, le) => {
    const pe = () => {
      if (_.isMounted) {
        let { next: be, bu: Re, u: Se, parent: Le, vnode: je } = _;
        {
          const pt = up(_);
          if (pt) {
            be && (be.el = je.el, E(_, be, le)), pt.asyncDep.then(() => {
              Gt(() => {
                _.isUnmounted || ne();
              }, L);
            });
            return;
          }
        }
        let ze = be, Je;
        Br(_, !1), be ? (be.el = je.el, E(_, be, le)) : be = je, Re && Ji(Re), (Je = be.props && be.props.onVnodeBeforeUpdate) && An(Je, Le, be, je), Br(_, !0);
        const ot = ec(_), yt = _.subTree;
        _.subTree = ot, g(
          yt,
          ot,
          // parent may have changed if it's in a teleport
          d(yt.el),
          // anchor may have changed if it's in a fragment
          G(yt),
          _,
          L,
          W
        ), be.el = ot.el, ze === null && Gv(_, ot.el), Se && Gt(Se, L), (Je = be.props && be.props.onVnodeUpdated) && Gt(
          () => An(Je, Le, be, je),
          L
        );
      } else {
        let be;
        const { el: Re, props: Se } = w, { bm: Le, m: je, parent: ze, root: Je, type: ot } = _, yt = Is(w);
        Br(_, !1), Le && Ji(Le), !yt && (be = Se && Se.onVnodeBeforeMount) && An(be, ze, w), Br(_, !0);
        {
          Je.ce && Je.ce._hasShadowRoot() && Je.ce._injectChildStyle(
            ot,
            _.parent ? _.parent.type : void 0
          );
          const pt = _.subTree = ec(_);
          g(
            null,
            pt,
            C,
            A,
            _,
            L,
            W
          ), w.el = pt.el;
        }
        if (je && Gt(je, L), !yt && (be = Se && Se.onVnodeMounted)) {
          const pt = w;
          Gt(
            () => An(be, ze, pt),
            L
          );
        }
        (w.shapeFlag & 256 || ze && Is(ze.vnode) && ze.vnode.shapeFlag & 256) && _.a && Gt(_.a, L), _.isMounted = !0, w = C = A = null;
      }
    };
    _.scope.on();
    const me = _.effect = new uf(pe);
    _.scope.off();
    const ne = _.update = me.run.bind(me), Ce = _.job = me.runIfDirty.bind(me);
    Ce.i = _, Ce.id = _.uid, me.scheduler = () => Zl(Ce), Br(_, !0), ne();
  }, E = (_, w, C) => {
    w.component = _;
    const A = _.vnode.props;
    _.vnode = w, _.next = null, jv(_, w.props, A, C), Xv(_, w.children, C), Fn(), Mf(_), Ln();
  }, X = (_, w, C, A, L, W, le, pe, me = !1) => {
    const ne = _ && _.children, Ce = _ ? _.shapeFlag : 0, be = w.children, { patchFlag: Re, shapeFlag: Se } = w;
    if (Re > 0) {
      if (Re & 128) {
        de(
          ne,
          be,
          C,
          A,
          L,
          W,
          le,
          pe,
          me
        );
        return;
      } else if (Re & 256) {
        _e(
          ne,
          be,
          C,
          A,
          L,
          W,
          le,
          pe,
          me
        );
        return;
      }
    }
    Se & 8 ? (Ce & 16 && ke(ne, L, W), be !== ne && c(C, be)) : Ce & 16 ? Se & 16 ? de(
      ne,
      be,
      C,
      A,
      L,
      W,
      le,
      pe,
      me
    ) : ke(ne, L, W, !0) : (Ce & 8 && c(C, ""), Se & 16 && M(
      be,
      C,
      A,
      L,
      W,
      le,
      pe,
      me
    ));
  }, _e = (_, w, C, A, L, W, le, pe, me) => {
    _ = _ || Kr, w = w || Kr;
    const ne = _.length, Ce = w.length, be = Math.min(ne, Ce);
    let Re;
    for (Re = 0; Re < be; Re++) {
      const Se = w[Re] = me ? Yn(w[Re]) : On(w[Re]);
      g(
        _[Re],
        Se,
        C,
        null,
        L,
        W,
        le,
        pe,
        me
      );
    }
    ne > Ce ? ke(
      _,
      L,
      W,
      !0,
      !1,
      be
    ) : M(
      w,
      C,
      A,
      L,
      W,
      le,
      pe,
      me,
      be
    );
  }, de = (_, w, C, A, L, W, le, pe, me) => {
    let ne = 0;
    const Ce = w.length;
    let be = _.length - 1, Re = Ce - 1;
    for (; ne <= be && ne <= Re; ) {
      const Se = _[ne], Le = w[ne] = me ? Yn(w[ne]) : On(w[ne]);
      if (Hs(Se, Le))
        g(
          Se,
          Le,
          C,
          null,
          L,
          W,
          le,
          pe,
          me
        );
      else
        break;
      ne++;
    }
    for (; ne <= be && ne <= Re; ) {
      const Se = _[be], Le = w[Re] = me ? Yn(w[Re]) : On(w[Re]);
      if (Hs(Se, Le))
        g(
          Se,
          Le,
          C,
          null,
          L,
          W,
          le,
          pe,
          me
        );
      else
        break;
      be--, Re--;
    }
    if (ne > be) {
      if (ne <= Re) {
        const Se = Re + 1, Le = Se < Ce ? w[Se].el : A;
        for (; ne <= Re; )
          g(
            null,
            w[ne] = me ? Yn(w[ne]) : On(w[ne]),
            C,
            Le,
            L,
            W,
            le,
            pe,
            me
          ), ne++;
      }
    } else if (ne > Re)
      for (; ne <= be; )
        Ie(_[ne], L, W, !0), ne++;
    else {
      const Se = ne, Le = ne, je = /* @__PURE__ */ new Map();
      for (ne = Le; ne <= Re; ne++) {
        const it = w[ne] = me ? Yn(w[ne]) : On(w[ne]);
        it.key != null && je.set(it.key, ne);
      }
      let ze, Je = 0;
      const ot = Re - Le + 1;
      let yt = !1, pt = 0;
      const mt = new Array(ot);
      for (ne = 0; ne < ot; ne++) mt[ne] = 0;
      for (ne = Se; ne <= be; ne++) {
        const it = _[ne];
        if (Je >= ot) {
          Ie(it, L, W, !0);
          continue;
        }
        let at;
        if (it.key != null)
          at = je.get(it.key);
        else
          for (ze = Le; ze <= Re; ze++)
            if (mt[ze - Le] === 0 && Hs(it, w[ze])) {
              at = ze;
              break;
            }
        at === void 0 ? Ie(it, L, W, !0) : (mt[at - Le] = ne + 1, at >= pt ? pt = at : yt = !0, g(
          it,
          w[at],
          C,
          null,
          L,
          W,
          le,
          pe,
          me
        ), Je++);
      }
      const on = yt ? Qv(mt) : Kr;
      for (ze = on.length - 1, ne = ot - 1; ne >= 0; ne--) {
        const it = Le + ne, at = w[it], Rt = w[it + 1], H = it + 1 < Ce ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Rt.el || hl(Rt)
        ) : A;
        mt[ne] === 0 ? g(
          null,
          at,
          C,
          H,
          L,
          W,
          le,
          pe,
          me
        ) : yt && (ze < 0 || ne !== on[ze] ? Be(at, C, H, 2) : ze--);
      }
    }
  }, Be = (_, w, C, A, L = null) => {
    const { el: W, type: le, transition: pe, children: me, shapeFlag: ne } = _;
    if (ne & 6) {
      Be(_.component.subTree, w, C, A);
      return;
    }
    if (ne & 128) {
      _.suspense.move(w, C, A);
      return;
    }
    if (ne & 64) {
      le.move(_, w, C, se);
      return;
    }
    if (le === ce) {
      r(W, w, C);
      for (let be = 0; be < me.length; be++)
        Be(me[be], w, C, A);
      r(_.anchor, w, C);
      return;
    }
    if (le === To) {
      R(_, w, C);
      return;
    }
    if (A !== 2 && ne & 1 && pe)
      if (A === 0)
        pe.persisted && !W[ko] ? r(W, w, C) : (pe.beforeEnter(W), r(W, w, C), Gt(() => pe.enter(W), L));
      else {
        const { leave: be, delayLeave: Re, afterLeave: Se } = pe, Le = () => {
          _.ctx.isUnmounted ? s(W) : r(W, w, C);
        }, je = () => {
          const ze = W._isLeaving || !!W[ko];
          W._isLeaving && W[ko](
            !0
            /* cancelled */
          ), pe.persisted && !ze ? Le() : be(W, () => {
            Le(), Se && Se();
          });
        };
        Re ? Re(W, Le, je) : je();
      }
    else
      r(W, w, C);
  }, Ie = (_, w, C, A = !1, L = !1) => {
    const {
      type: W,
      props: le,
      ref: pe,
      children: me,
      dynamicChildren: ne,
      shapeFlag: Ce,
      patchFlag: be,
      dirs: Re,
      cacheIndex: Se,
      memo: Le
    } = _;
    if ((be === -2 || ne && ne.hasOnce) && (L = !1), pe != null && (Fn(), ii(pe, null, C, _, !0), Ln()), Se != null && (!_.ctx || _.ctx === w) && (w.renderCache[Se] = void 0), Ce & 256) {
      w.ctx.deactivate(_);
      return;
    }
    const je = Ce & 1 && Re, ze = !Is(_);
    let Je;
    if (ze && (Je = le && le.onVnodeBeforeUnmount) && An(Je, w, _), Ce & 6)
      Me(_.component, C, A);
    else {
      if (Ce & 128) {
        _.suspense.unmount(C, A);
        return;
      }
      je && qr(_, null, w, "beforeUnmount"), Ce & 64 ? _.type.remove(
        _,
        w,
        C,
        se,
        A
      ) : ne && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !ne.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (W !== ce || be > 0 && be & 64) ? ke(
        ne,
        w,
        C,
        !1,
        !0
      ) : (W === ce && be & 384 || !L && Ce & 16) && ke(me, w, C), A && Pe(_);
    }
    const ot = Le != null && Se == null;
    (ze && (Je = le && le.onVnodeUnmounted) || je || ot) && Gt(() => {
      Je && An(Je, w, _), je && qr(_, null, w, "unmounted"), ot && (_.el = null);
    }, C);
  }, Pe = (_) => {
    const { type: w, el: C, anchor: A, transition: L } = _, W = w === ce;
    if (W && !L) {
      Ne(C, A);
      return;
    }
    if (w === To) {
      T(_), L && !L.persisted && L.afterLeave && L.afterLeave();
      return;
    }
    const le = W ? ul(_) : _, pe = () => {
      W ? d(C) && Ne(C, A) : s(C), L && !L.persisted && L.afterLeave && L.afterLeave();
    };
    if (le && le.shapeFlag & 1 && L && !L.persisted) {
      const { leave: me, delayLeave: ne } = L, Ce = le.el, be = () => me(Ce, pe);
      ne ? ne(Ce, pe, be) : be();
    } else
      pe();
  }, Ne = (_, w) => {
    let C;
    for (; _ !== w; )
      C = f(_), s(_), _ = C;
    s(w);
  }, Me = (_, w, C) => {
    const { bum: A, scope: L, job: W, subTree: le, um: pe, m: me, a: ne } = _;
    rc(me), rc(ne), A && Ji(A), L.stop(), W ? (W.flags |= 8, Ie(le, _, w, C)) : _.vnode.el && le && (le.transition = _.vnode.transition, Ie(le, _, w, C)), pe && Gt(pe, w), Gt(() => {
      _.isUnmounted = !0;
    }, w);
  }, ke = (_, w, C, A = !1, L = !1, W = 0) => {
    for (let le = W; le < _.length; le++)
      Ie(_[le], w, C, A, L);
  }, G = (_) => {
    if (_.shapeFlag & 6)
      return G(_.component.subTree);
    if (_.shapeFlag & 128)
      return _.suspense.next();
    const w = f(_.anchor || _.el), C = w && w[Ff];
    return C ? f(C) : w;
  }, ue = (_, w, C) => {
    const A = _ && w._vnode ? void 0 : _ && _.component ? _.component.uid : rg();
    cv(() => {
      _ == null ? w._vnode && Ie(w._vnode, null, null, !0) : g(
        w._vnode || null,
        _,
        w,
        null,
        null,
        null,
        C
      ), w._vnode = _;
    }, A);
  }, se = {
    p: g,
    um: Ie,
    m: Be,
    r: Pe,
    mt: ae,
    mc: M,
    pc: X,
    pbc: q,
    n: G,
    o: e
  };
  return {
    render: ue,
    hydrate: void 0,
    createApp: qv(ue)
  };
}
function Ro({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Br({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Jv(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function tu(e, t, n = !1) {
  const r = e.children, s = t.children;
  if (Fe(r) && Fe(s))
    for (let i = 0; i < r.length; i++) {
      const a = r[i];
      let o = s[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = s[i] = Yn(s[i]), o.el = a.el), !n && o.patchFlag !== -2 && tu(a, o)), o.type === eo && (o.patchFlag === -1 && (o = s[i] = Yn(o)), o.el = a.el), o.type === an && !o.el && (o.el = a.el);
    }
}
function Qv(e) {
  const t = e.slice(), n = [0];
  let r, s, i, a, o;
  const l = e.length;
  for (r = 0; r < l; r++) {
    const u = e[r];
    if (u !== 0) {
      if (s = n[n.length - 1], e[s] < u) {
        t[r] = s, n.push(r);
        continue;
      }
      for (i = 0, a = n.length - 1; i < a; )
        o = i + a >> 1, e[n[o]] < u ? i = o + 1 : a = o;
      u < e[n[i]] && (i > 0 && (t[r] = n[i - 1]), n[i] = r);
    }
  }
  for (i = n.length, a = n[i - 1]; i-- > 0; )
    n[i] = a, a = t[a];
  return n;
}
function up(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : up(t);
}
function rc(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function hl(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? hl(t.subTree) : null;
}
const cp = (e) => e.__isSuspense;
function eg(e, t) {
  t && t.pendingBranch ? Fe(e) ? t.effects.push(...e) : t.effects.push(e) : uv(e);
}
const ce = /* @__PURE__ */ Symbol.for("v-fgt"), eo = /* @__PURE__ */ Symbol.for("v-txt"), an = /* @__PURE__ */ Symbol.for("v-cmt"), To = /* @__PURE__ */ Symbol.for("v-stc"), er = [];
let zt = null;
function v(e = !1) {
  er.push(zt = e ? null : []);
}
function nu() {
  er.pop(), zt = er[er.length - 1] || null;
}
let Cs = 1;
function pa(e, t = !1) {
  Cs += e, e < 0 && zt && t && (zt.hasOnce = !0);
}
function dp(e) {
  return e.dynamicChildren = Cs > 0 ? zt || Kr : null, nu(), Cs > 0 && zt && zt.push(e), e;
}
function S(e, t, n, r, s, i) {
  return dp(
    m(
      e,
      t,
      n,
      r,
      s,
      i,
      !0
    )
  );
}
function ye(e, t, n, r, s) {
  return dp(
    oe(
      e,
      t,
      n,
      r,
      s,
      !0
    )
  );
}
function ks(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Hs(e, t) {
  return e.type === t.type && e.key === t.key;
}
const fp = ({ key: e }) => e ?? null, Qi = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? ft(e) || /* @__PURE__ */ We(e) || He(e) ? { i: Ot, r: e, k: t, f: !!n } : e : null);
function m(e, t = null, n = null, r = 0, s = null, i = e === ce ? 0 : 1, a = !1, o = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && fp(t),
    ref: t && Qi(t),
    scopeId: Df,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: i,
    patchFlag: r,
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: Ot
  };
  return o ? (ma(l, n), i & 128 && e.normalize(l)) : n && (l.shapeFlag |= ft(n) ? 8 : 16), Cs > 0 && // avoid a block node from tracking itself
  !a && // has current parent block
  zt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && zt.push(l), l;
}
const oe = tg;
function tg(e, t = null, n = null, r = 0, s = null, i = !1) {
  if ((!e || e === jf) && (e = an), ks(e)) {
    const o = ts(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && ma(o, n), Cs > 0 && !i && zt && (o.shapeFlag & 6 ? zt[zt.indexOf(e)] = o : zt.push(o)), o.patchFlag = -2, o;
  }
  if (ug(e) && (e = e.__vccOpts), t) {
    t = Pn(t);
    let { class: o, style: l } = t;
    o && !ft(o) && (t.class = Ge(o)), st(l) && (/* @__PURE__ */ ja(l) && !Fe(l) && (l = Dt({}, l)), t.style = Ct(l));
  }
  const a = ft(e) ? 1 : cp(e) ? 128 : Ya(e) ? 64 : st(e) ? 4 : He(e) ? 2 : 0;
  return m(
    e,
    t,
    n,
    r,
    s,
    a,
    i,
    !0
  );
}
function Pn(e) {
  return e ? /* @__PURE__ */ ja(e) || rp(e) ? Dt({}, e) : e : null;
}
function ts(e, t, n = !1, r = !1) {
  const { props: s, ref: i, patchFlag: a, children: o, transition: l } = e, u = t ? Xe(s || {}, t) : s, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && fp(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? Fe(i) ? i.concat(Qi(t)) : [i, Qi(t)] : Qi(t)
    ) : i,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: o,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== ce ? a === -1 ? 16 : a | 16 : a,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: l,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && ts(e.ssContent),
    ssFallback: e.ssFallback && ts(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return l && r && ca(
    c,
    l.clone(c)
  ), c;
}
function qe(e = " ", t = 0) {
  return oe(eo, null, e, t);
}
function fe(e = "", t = !1) {
  return t ? (v(), ye(an, null, e)) : oe(an, null, e);
}
function On(e) {
  return e == null || typeof e == "boolean" ? oe(an) : Fe(e) ? oe(
    ce,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : ks(e) ? Yn(e) : oe(eo, null, String(e));
}
function Yn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ts(e);
}
function ma(e, t) {
  let n = 0;
  const { shapeFlag: r } = e;
  if (t == null)
    t = null;
  else if (Fe(t))
    n = 16;
  else if (typeof t == "object")
    if (r & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), ma(e, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = t._;
      !s && !rp(t) ? t._ctx = Ot : s === 3 && Ot && (Ot.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (He(t)) {
    if (r & 65) {
      ma(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ot }, n = 32;
  } else
    t = String(t), r & 64 ? (n = 16, t = [qe(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Xe(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    for (const s in r)
      if (s === "class")
        t.class !== r.class && (t.class = Ge([t.class, r.class]));
      else if (s === "style")
        t.style = Ct([t.style, r.style]);
      else if (Ma(s)) {
        const i = t[s], a = r[s];
        a && i !== a && !(Fe(i) && i.includes(a)) ? t[s] = i ? [].concat(i, a) : a : a == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Oa(s) && (t[s] = a);
      } else s !== "" && (t[s] = r[s]);
  }
  return t;
}
function An(e, t, n, r = null) {
  Sn(e, t, 7, [
    n,
    r
  ]);
}
const ng = Zf();
let pp = 0;
function rg() {
  return pp;
}
function sg(e, t, n) {
  const r = e.type, s = (t ? t.appContext : e.appContext) || ng, i = {
    uid: pp++,
    vnode: e,
    type: r,
    parent: t,
    appContext: s,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new lf(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(s.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: ip(r, s),
    emitsOptions: Jf(r, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ct,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: ct,
    data: ct,
    props: ct,
    attrs: ct,
    slots: ct,
    refs: ct,
    setupState: ct,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Nv.bind(null, i), e.ce && e.ce(i), i;
}
let Nt = null;
const hn = () => Nt || Ot;
let ha, mi;
{
  const e = Ba(), t = (n, r) => {
    let s;
    return (s = e[n]) || (s = e[n] = []), s.push(r), (i) => {
      s.length > 1 ? s.forEach((a) => a(i)) : s[0](i);
    };
  };
  ha = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Nt = n
  ), mi = t(
    "__VUE_SSR_SETTERS__",
    (n) => hi = n
  );
}
const Pi = (e) => {
  const t = Nt;
  return ha(e), e.scope.on(), () => {
    e.scope.off(), ha(t);
  };
}, sc = () => {
  Nt && Nt.scope.off(), ha(null);
};
function mp(e) {
  return e.vnode.shapeFlag & 4;
}
let hi = !1;
function ig(e, t = !1, n = !1) {
  t && mi(t);
  const { props: r, children: s } = e.vnode, i = mp(e);
  Hv(e, r, i, t), Wv(e, s, n || t);
  const a = i ? ag(e, t) : void 0;
  return t && mi(!1), a;
}
function ag(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, kv);
  const { setup: r } = n;
  if (r) {
    Fn();
    const s = e.setupContext = r.length > 1 ? vp(e) : null, i = Pi(e), a = wi(
      r,
      e,
      0,
      [
        e.props,
        s
      ]
    ), o = ef(a);
    if (Ln(), i(), (o || e.sp) && !Is(e) && Vf(e), o) {
      if (a.then(sc, sc), t)
        return a.then((l) => {
          mi(!0);
          try {
            ic(e, l, t);
          } finally {
            mi(!1);
          }
        }).catch((l) => {
          Wa(l, e, 0);
        });
      e.asyncDep = a;
    } else
      ic(e, a);
  } else
    hp(e);
}
function ic(e, t, n) {
  He(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : st(t) && (e.setupState = Af(t)), hp(e);
}
function hp(e, t, n) {
  const r = e.type;
  e.render || (e.render = r.render || Bn);
  {
    const s = Pi(e);
    Fn();
    try {
      Tv(e);
    } finally {
      Ln(), s();
    }
  }
}
const og = {
  get(e, t) {
    return Bt(e, "get", ""), e[t];
  }
};
function vp(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, og),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function to(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Af(za(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in ai)
        return ai[n](e);
    },
    has(t, n) {
      return n in t || n in ai;
    }
  })) : e.proxy;
}
function lg(e, t = !0) {
  return He(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ug(e) {
  return He(e) && "__vccOpts" in e;
}
const x = (e, t) => /* @__PURE__ */ sv(e, t, hi);
function cn(e, t, n) {
  try {
    pa(-1);
    const r = arguments.length;
    return r === 2 ? st(t) && !Fe(t) ? ks(t) ? oe(e, null, [t]) : oe(e, t) : oe(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && ks(n) && (n = [n]), oe(e, t, n));
  } finally {
    pa(1);
  }
}
function cg(e, t, n, r) {
  const s = n[r];
  if (s && dg(s, e))
    return s;
  const i = t();
  return i.memo = e.slice(), i.cacheIndex = r, n[r] = i;
}
function dg(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let r = 0; r < n.length; r++)
    if (bn(n[r], t[r]))
      return !1;
  return Cs > 0 && zt && zt.push(e), !0;
}
const fg = "3.5.44";
/**
* @vue/runtime-dom v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let vl;
const ac = typeof window < "u" && window.trustedTypes;
if (ac)
  try {
    vl = /* @__PURE__ */ ac.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const gp = vl ? (e) => vl.createHTML(e) : (e) => e, pg = "http://www.w3.org/2000/svg", mg = "http://www.w3.org/1998/Math/MathML", Xn = typeof document < "u" ? document : null, oc = Xn && /* @__PURE__ */ Xn.createElement("template"), hg = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, r) => {
    const s = t === "svg" ? Xn.createElementNS(pg, e) : t === "mathml" ? Xn.createElementNS(mg, e) : n ? Xn.createElement(e, { is: n }) : Xn.createElement(e);
    return e === "select" && r && r.multiple != null && s.setAttribute("multiple", r.multiple), s;
  },
  createText: (e) => Xn.createTextNode(e),
  createComment: (e) => Xn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Xn.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, r, s, i) {
    const a = n ? n.previousSibling : t.lastChild;
    if (s && (s === i || s.nextSibling))
      for (; t.insertBefore(s.cloneNode(!0), n), !(s === i || !(s = s.nextSibling)); )
        ;
    else {
      oc.innerHTML = gp(
        r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e
      );
      const o = oc.content;
      if (r === "svg" || r === "mathml") {
        const l = o.firstChild;
        for (; l.firstChild; )
          o.appendChild(l.firstChild);
        o.removeChild(l);
      }
      t.insertBefore(o, n);
    }
    return [
      // first
      a ? a.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, vg = /* @__PURE__ */ Symbol("_vtc");
function gg(e, t, n) {
  const r = e[vg];
  r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const va = /* @__PURE__ */ Symbol("_vod"), yp = /* @__PURE__ */ Symbol("_vsh"), yg = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[va] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : js(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: r }) {
    !t != !n && (r ? t ? (r.beforeEnter(e), js(e, !0), r.enter(e)) : r.leave(e, () => {
      js(e, !1);
    }) : js(e, t));
  },
  beforeUnmount(e, { value: t }) {
    js(e, t);
  }
};
function js(e, t) {
  e.style.display = t ? e[va] : "none", e[yp] = !t;
}
const bg = /* @__PURE__ */ Symbol(""), _g = /(?:^|;)\s*display\s*:/;
function Ig(e, t, n) {
  const r = e.style, s = ft(n);
  let i = !1;
  if (n && !s) {
    if (t)
      if (ft(t))
        for (const a of t.split(";")) {
          const o = a.slice(0, a.indexOf(":")).trim();
          n[o] == null && Js(r, o, "");
        }
      else
        for (const a in t)
          n[a] == null && Js(r, a, "");
    for (const a in n) {
      a === "display" && (i = !0);
      const o = n[a];
      o != null ? Sg(
        e,
        a,
        !ft(t) && t ? t[a] : void 0,
        o
      ) || Js(r, a, o) : Js(r, a, "");
    }
  } else if (s) {
    if (t !== n) {
      const a = r[bg];
      a && (n += ";" + a), r.cssText = n, i = _g.test(n);
    }
  } else t && e.removeAttribute("style");
  va in e && ((!s || t !== n) && (e[va] = i ? r.display : ""), e[yp] && (r.display = "none"));
}
const qi = /\s*!important$/;
function Js(e, t, n) {
  if (Fe(n))
    n.forEach((r) => Js(e, t, r));
  else if (n == null && (n = ""), t.startsWith("--"))
    qi.test(n) ? e.setProperty(t, n.replace(qi, ""), "important") : e.setProperty(t, n);
  else {
    const r = wg(e, t);
    qi.test(n) ? e.setProperty(
      Tr(r),
      n.replace(qi, ""),
      "important"
    ) : e[r] = n;
  }
}
const lc = ["Webkit", "Moz", "ms"], Eo = {};
function wg(e, t) {
  const n = Eo[t];
  if (n)
    return n;
  let r = $t(t);
  if (r !== "filter" && r in e)
    return Eo[t] = r;
  r = qa(r);
  for (let s = 0; s < lc.length; s++) {
    const i = lc[s] + r;
    if (i in e)
      return Eo[t] = i;
  }
  return t;
}
function Sg(e, t, n, r) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && ft(r) && n === r;
}
const uc = "http://www.w3.org/1999/xlink";
function cc(e, t, n, r, s, i = Rh(t)) {
  r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(uc, t.slice(6, t.length)) : e.setAttributeNS(uc, t, n) : n == null || i && !sf(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : rn(n) ? String(n) : n
  );
}
function dc(e, t, n, r, s) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? gp(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, l = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (o !== l || !("_value" in e)) && (e.value = l), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let a = !1;
  if (n === "" || n == null) {
    const o = typeof e[t];
    o === "boolean" ? n = sf(n) : n == null && o === "string" ? (n = "", a = !0) : o === "number" && (n = 0, a = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  a && e.removeAttribute(s || t);
}
function vs(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function Pg(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
const fc = /* @__PURE__ */ Symbol("_vei");
function xg(e, t, n, r, s = null) {
  const i = e[fc] || (e[fc] = {}), a = i[t];
  if (r && a)
    a.value = r;
  else {
    const [o, l] = Ag(t);
    if (r) {
      const u = i[t] = Eg(
        r,
        s
      );
      vs(e, o, u, l);
    } else a && (Pg(e, o, a, l), i[t] = void 0);
  }
}
const Cg = /(Once|Passive|Capture)$/, kg = /^on:?(?:Once|Passive|Capture)$/;
function Ag(e) {
  let t, n;
  for (; (n = e.match(Cg)) && !kg.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Tr(e.slice(2)), t];
}
let Mo = 0;
const Rg = /* @__PURE__ */ Promise.resolve(), Tg = () => Mo || (Rg.then(() => Mo = 0), Mo = Date.now());
function Eg(e, t) {
  const n = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= n.attached)
      return;
    const s = n.value;
    if (Fe(s)) {
      const i = r.stopImmediatePropagation;
      r.stopImmediatePropagation = () => {
        i.call(r), r._stopped = !0;
      };
      const a = s.slice(), o = [r];
      for (let l = 0; l < a.length && !r._stopped; l++) {
        const u = a[l];
        u && Sn(
          u,
          t,
          5,
          o
        );
      }
    } else
      Sn(
        s,
        t,
        5,
        [r]
      );
  };
  return n.value = e, n.attached = Tg(), n;
}
const pc = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Mg = (e, t, n, r, s, i) => {
  const a = s === "svg";
  t === "class" ? gg(e, r, a) : t === "style" ? Ig(e, n, r) : Ma(t) ? Oa(t) || xg(e, t, n, r, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Og(e, t, r, a)) ? (dc(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && cc(e, t, r, a, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  ($g(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !ft(r))) ? dc(e, $t(t), r, i, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), cc(e, t, r, a));
};
function Og(e, t, n, r) {
  if (r)
    return !!(t === "innerHTML" || t === "textContent" || t in e && pc(t) && He(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return pc(t) && ft(n) ? !1 : t in e;
}
function $g(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const r = $t(t);
  return Array.isArray(n) ? n.some((s) => $t(s) === r) : Object.keys(n).some((s) => $t(s) === r);
}
const mc = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Fe(t) ? (n) => Ji(t, n) : t;
};
function Dg(e) {
  e.target.composing = !0;
}
function hc(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Bi = /* @__PURE__ */ Symbol("_assign"), Ni = /* @__PURE__ */ Symbol("_initialValue");
function Oo(e, t, n) {
  return t && (e = e.trim()), n && (e = zl(e)), e;
}
const qg = {
  created(e, { modifiers: { lazy: t, trim: n, number: r } }, s) {
    e.parentNode && (e.type === "text" ? e[Ni] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Ni] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Bi] = mc(s);
    const i = r || s.props && s.props.type === "number";
    vs(e, t ? "change" : "input", (a) => {
      a.target.composing || e[Bi](Oo(e.value, n, i));
    }), (n || i) && vs(e, "change", () => {
      e.value = Oo(e.value, n, i);
    }), t || (vs(e, "compositionstart", Dg), vs(e, "compositionend", hc), vs(e, "change", hc));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
    const s = t ?? "", i = e[Ni];
    delete e[Ni], i !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== i ? e[Bi](Oo(e.value, n, r)) : e.value = s;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: s, number: i } }, a) {
    if (e[Bi] = mc(a), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? zl(e.value) : e.value, l = t ?? "";
    if (o === l)
      return;
    const u = e.getRootNode();
    (u instanceof Document || u instanceof ShadowRoot) && u.activeElement === e && e.type !== "range" && (r && t === n || s && e.value.trim() === l) || (e.value = l);
  }
}, Bg = ["ctrl", "shift", "alt", "meta"], Ng = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => Bg.some((n) => e[`${n}Key`] && !t.includes(n))
}, dn = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), r = t.join(".");
  return n[r] || (n[r] = ((s, ...i) => {
    for (let a = 0; a < t.length; a++) {
      const o = Ng[t[a]];
      if (o && o(s, t)) return;
    }
    return e(s, ...i);
  }));
}, Fg = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Jr = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), r = t.join(".");
  return n[r] || (n[r] = ((s) => {
    if (!("key" in s))
      return;
    const i = Tr(s.key);
    if (t.some(
      (a) => a === i || Fg[a] === i
    ))
      return e(s);
  }));
}, Lg = /* @__PURE__ */ Dt({ patchProp: Mg }, hg);
let vc;
function Vg() {
  return vc || (vc = Yv(Lg));
}
const Ug = ((...e) => {
  const t = Vg().createApp(...e), { mount: n } = t;
  return t.mount = (r) => {
    const s = Hg(r);
    if (!s) return;
    const i = t._component;
    !He(i) && !i.render && !i.template && (i.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const a = n(s, !1, Gg(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), a;
  }, t;
});
function Gg(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Hg(e) {
  return ft(e) ? document.querySelector(e) : e;
}
/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
let bp;
const no = (e) => bp = e, _p = (
  /* istanbul ignore next */
  Symbol()
);
function gl(e) {
  return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var oi;
(function(e) {
  e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
})(oi || (oi = {}));
function jg() {
  const e = Fa(!0), t = e.run(() => /* @__PURE__ */ F({}));
  let n = [], r = [];
  const s = za({
    install(i) {
      no(s), s._a = i, i.provide(_p, s), i.config.globalProperties.$pinia = s, r.forEach((a) => n.push(a)), r = [];
    },
    use(i) {
      return this._a ? n.push(i) : r.push(i), this;
    },
    _p: n,
    // it's actually undefined here
    // @ts-expect-error
    _a: null,
    _e: e,
    _s: /* @__PURE__ */ new Map(),
    state: t
  });
  return s;
}
const Ip = () => {
};
function gc(e, t, n, r = Ip) {
  e.push(t);
  const s = () => {
    const i = e.indexOf(t);
    i > -1 && (e.splice(i, 1), r());
  };
  return !n && La() && Kl(s), s;
}
function cs(e, ...t) {
  e.slice().forEach((n) => {
    n(...t);
  });
}
const zg = (e) => e(), yc = Symbol(), $o = Symbol();
function yl(e, t) {
  e instanceof Map && t instanceof Map ? t.forEach((n, r) => e.set(r, n)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
  for (const n in t) {
    if (!t.hasOwnProperty(n))
      continue;
    const r = t[n], s = e[n];
    gl(s) && gl(r) && e.hasOwnProperty(n) && !/* @__PURE__ */ We(r) && !/* @__PURE__ */ Nn(r) ? e[n] = yl(s, r) : e[n] = r;
  }
  return e;
}
const Kg = (
  /* istanbul ignore next */
  Symbol()
);
function Wg(e) {
  return !gl(e) || !e.hasOwnProperty(Kg);
}
const { assign: vr } = Object;
function Xg(e) {
  return !!(/* @__PURE__ */ We(e) && e.effect);
}
function Yg(e, t, n, r) {
  const { state: s, actions: i, getters: a } = t, o = n.state.value[e];
  let l;
  function u() {
    o || (n.state.value[e] = s ? s() : {});
    const c = /* @__PURE__ */ sn(n.state.value[e]);
    return vr(c, i, Object.keys(a || {}).reduce((d, f) => (d[f] = za(x(() => {
      no(n);
      const p = n._s.get(e);
      return a[f].call(p, p);
    })), d), {}));
  }
  return l = wp(e, u, t, n, r, !0), l;
}
function wp(e, t, n = {}, r, s, i) {
  let a;
  const o = vr({ actions: {} }, n), l = { deep: !0 };
  let u, c, d = [], f = [], p;
  const y = r.state.value[e];
  !i && !y && (r.state.value[e] = {});
  let g;
  function b(M) {
    let z;
    u = c = !1, typeof M == "function" ? (M(r.state.value[e]), z = {
      type: oi.patchFunction,
      storeId: e,
      events: p
    }) : (yl(r.state.value[e], M), z = {
      type: oi.patchObject,
      payload: M,
      storeId: e,
      events: p
    });
    const q = g = Symbol();
    rt().then(() => {
      g === q && (u = !0);
    }), c = !0, cs(d, z, r.state.value[e]);
  }
  const P = i ? function() {
    const { state: z } = n, q = z ? z() : {};
    this.$patch((K) => {
      vr(K, q);
    });
  } : (
    /* istanbul ignore next */
    Ip
  );
  function I() {
    a.stop(), d = [], f = [], r._s.delete(e);
  }
  const R = (M, z = "") => {
    if (yc in M)
      return M[$o] = z, M;
    const q = function() {
      no(r);
      const K = Array.from(arguments), Y = [], ie = [];
      function ae(E) {
        Y.push(E);
      }
      function k(E) {
        ie.push(E);
      }
      cs(f, {
        args: K,
        name: q[$o],
        store: U,
        after: ae,
        onError: k
      });
      let D;
      try {
        D = M.apply(this && this.$id === e ? this : U, K);
      } catch (E) {
        throw cs(ie, E), E;
      }
      return D instanceof Promise ? D.then((E) => (cs(Y, E), E)).catch((E) => (cs(ie, E), Promise.reject(E))) : (cs(Y, D), D);
    };
    return q[yc] = !0, q[$o] = z, q;
  }, T = {
    _p: r,
    // _s: scope,
    $id: e,
    $onAction: gc.bind(null, f),
    $patch: b,
    $reset: P,
    $subscribe(M, z = {}) {
      const q = gc(d, M, z.detached, () => K()), K = a.run(() => Ae(() => r.state.value[e], (Y) => {
        (z.flush === "sync" ? c : u) && M({
          storeId: e,
          type: oi.direct,
          events: p
        }, Y);
      }, vr({}, l, z)));
      return q;
    },
    $dispose: I
  }, U = /* @__PURE__ */ Yt(T);
  r._s.set(e, U);
  const O = (r._a && r._a.runWithContext || zg)(() => r._e.run(() => (a = Fa()).run(() => t({ action: R }))));
  for (const M in O) {
    const z = O[M];
    if (/* @__PURE__ */ We(z) && !Xg(z) || /* @__PURE__ */ Nn(z))
      i || (y && Wg(z) && (/* @__PURE__ */ We(z) ? z.value = y[M] : yl(z, y[M])), r.state.value[e][M] = z);
    else if (typeof z == "function") {
      const q = R(z, M);
      O[M] = q, o.actions[M] = z;
    }
  }
  return vr(U, O), vr(/* @__PURE__ */ Qe(U), O), Object.defineProperty(U, "$state", {
    get: () => r.state.value[e],
    set: (M) => {
      b((z) => {
        vr(z, M);
      });
    }
  }), r._p.forEach((M) => {
    vr(U, a.run(() => M({
      store: U,
      app: r._a,
      pinia: r,
      options: o
    })));
  }), y && i && n.hydrate && n.hydrate(U.$state, y), u = !0, c = !0, U;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function ru(e, t, n) {
  let r, s;
  const i = typeof t == "function";
  typeof e == "string" ? (r = e, s = i ? n : t) : (s = e, r = e.id);
  function a(o, l) {
    const u = dv();
    return o = // in test mode, ignore the argument provided as we can always retrieve a
    // pinia instance with getActivePinia()
    o || (u ? Wt(_p, null) : null), o && no(o), o = bp, o._s.has(r) || (i ? wp(r, t, s, o) : Yg(r, s, o)), o._s.get(r);
  }
  return a.$id = r, a;
}
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
const gs = typeof document < "u";
function Sp(e) {
  return typeof e == "object" || "displayName" in e || "props" in e || "__vccOpts" in e;
}
function Zg(e) {
  return e.__esModule || e[Symbol.toStringTag] === "Module" || e.default && Sp(e.default);
}
const nt = Object.assign;
function Do(e, t) {
  const n = {};
  for (const r in t) {
    const s = t[r];
    n[r] = xn(s) ? s.map(e) : e(s);
  }
  return n;
}
const li = () => {
}, xn = Array.isArray;
function bc(e, t) {
  const n = {};
  for (const r in e) n[r] = r in t ? t[r] : e[r];
  return n;
}
const Pp = /#/g, Jg = /&/g, Qg = /\//g, ey = /=/g, ty = /\?/g, xp = /\+/g, ny = /%5B/g, ry = /%5D/g, Cp = /%5E/g, sy = /%60/g, kp = /%7B/g, iy = /%7C/g, Ap = /%7D/g, ay = /%20/g;
function su(e) {
  return e == null ? "" : encodeURI("" + e).replace(iy, "|").replace(ny, "[").replace(ry, "]");
}
function oy(e) {
  return su(e).replace(kp, "{").replace(Ap, "}").replace(Cp, "^");
}
function bl(e) {
  return su(e).replace(xp, "%2B").replace(ay, "+").replace(Pp, "%23").replace(Jg, "%26").replace(sy, "`").replace(kp, "{").replace(Ap, "}").replace(Cp, "^");
}
function ly(e) {
  return bl(e).replace(ey, "%3D");
}
function uy(e) {
  return su(e).replace(Pp, "%23").replace(ty, "%3F");
}
function cy(e) {
  return uy(e).replace(Qg, "%2F");
}
function vi(e) {
  if (e == null) return null;
  try {
    return decodeURIComponent("" + e);
  } catch {
  }
  return "" + e;
}
const dy = /\/$/, fy = (e) => e.replace(dy, "");
function qo(e, t, n = "/") {
  let r, s = {}, i = "", a = "";
  const o = t.indexOf("#");
  let l = t.indexOf("?");
  return l = o >= 0 && l > o ? -1 : l, l >= 0 && (r = t.slice(0, l), i = t.slice(l, o > 0 ? o : t.length), s = e(i.slice(1))), o >= 0 && (r = r || t.slice(0, o), a = t.slice(o, t.length)), r = vy(r ?? t, n), {
    fullPath: r + i + a,
    path: r,
    query: s,
    hash: vi(a)
  };
}
function py(e, t) {
  const n = t.query ? e(t.query) : "";
  return t.path + (n && "?") + n + (t.hash || "");
}
function _c(e, t) {
  return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/";
}
function my(e, t, n) {
  const r = t.matched.length - 1, s = n.matched.length - 1;
  return r > -1 && r === s && As(t.matched[r], n.matched[s]) && Rp(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function As(e, t) {
  return (e.aliasOf || e) === (t.aliasOf || t);
}
function Rp(e, t) {
  if (Object.keys(e).length !== Object.keys(t).length) return !1;
  for (var n in e) if (!hy(e[n], t[n])) return !1;
  return !0;
}
function hy(e, t) {
  return xn(e) ? Ic(e, t) : xn(t) ? Ic(t, e) : (e == null ? void 0 : e.valueOf()) === (t == null ? void 0 : t.valueOf());
}
function Ic(e, t) {
  return xn(t) ? e.length === t.length && e.every((n, r) => n === t[r]) : e.length === 1 && e[0] === t;
}
function vy(e, t) {
  if (e.startsWith("/")) return e;
  if (!e) return t;
  const n = t.split("/"), r = e.split("/"), s = r[r.length - 1];
  (s === ".." || s === ".") && r.push("");
  let i = n.length - 1, a, o;
  for (a = 0; a < r.length; a++)
    if (o = r[a], o !== ".")
      if (o === "..")
        i > 1 && i--;
      else break;
  return n.slice(0, i).join("/") + "/" + r.slice(a).join("/");
}
const fr = {
  path: "/",
  name: void 0,
  params: {},
  query: {},
  hash: "",
  fullPath: "/",
  matched: [],
  meta: {},
  redirectedFrom: void 0
};
let _l = /* @__PURE__ */ (function(e) {
  return e.pop = "pop", e.push = "push", e;
})({}), Bo = /* @__PURE__ */ (function(e) {
  return e.back = "back", e.forward = "forward", e.unknown = "", e;
})({});
function gy(e) {
  if (!e) if (gs) {
    const t = document.querySelector("base");
    e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^\/]+/, "");
  } else e = "/";
  return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), fy(e);
}
const yy = /^[^#]+#/;
function by(e, t) {
  return e.replace(yy, "#") + t;
}
function _y(e, t) {
  const n = document.documentElement.getBoundingClientRect(), r = e.getBoundingClientRect();
  return {
    behavior: t.behavior,
    left: r.left - n.left - (t.left || 0),
    top: r.top - n.top - (t.top || 0)
  };
}
const ro = () => ({
  left: window.scrollX,
  top: window.scrollY
});
function Iy(e) {
  let t;
  if ("el" in e) {
    const n = e.el, r = typeof n == "string" && n.startsWith("#"), s = typeof n == "string" ? r ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
    if (!s)
      return;
    t = _y(s, e);
  } else t = e;
  "scrollBehavior" in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left != null ? t.left : window.scrollX, t.top != null ? t.top : window.scrollY);
}
function wc(e, t) {
  return (history.state ? history.state.position - t : -1) + e;
}
const Il = /* @__PURE__ */ new Map();
function wy(e, t) {
  Il.set(e, t);
}
function Sy(e) {
  const t = Il.get(e);
  return Il.delete(e), t;
}
function Py(e) {
  return typeof e == "string" || e && typeof e == "object";
}
function Tp(e) {
  return typeof e == "string" || typeof e == "symbol";
}
let gt = /* @__PURE__ */ (function(e) {
  return e[e.MATCHER_NOT_FOUND = 1] = "MATCHER_NOT_FOUND", e[e.NAVIGATION_GUARD_REDIRECT = 2] = "NAVIGATION_GUARD_REDIRECT", e[e.NAVIGATION_ABORTED = 4] = "NAVIGATION_ABORTED", e[e.NAVIGATION_CANCELLED = 8] = "NAVIGATION_CANCELLED", e[e.NAVIGATION_DUPLICATED = 16] = "NAVIGATION_DUPLICATED", e;
})({});
const Ep = Symbol("");
gt.MATCHER_NOT_FOUND + "", gt.NAVIGATION_GUARD_REDIRECT + "", gt.NAVIGATION_ABORTED + "", gt.NAVIGATION_CANCELLED + "", gt.NAVIGATION_DUPLICATED + "";
function Rs(e, t) {
  return nt(/* @__PURE__ */ new Error(), {
    type: e,
    [Ep]: !0
  }, t);
}
function zn(e, t) {
  return e instanceof Error && Ep in e && (t == null || !!(e.type & t));
}
const xy = [
  "params",
  "query",
  "hash"
];
function Cy(e) {
  if (typeof e == "string") return e;
  if (e.path != null) return e.path;
  const t = {};
  for (const n of xy) n in e && (t[n] = e[n]);
  return JSON.stringify(t, null, 2);
}
function ky(e) {
  const t = {};
  if (e === "" || e === "?") return t;
  const n = (e[0] === "?" ? e.slice(1) : e).split("&");
  for (let r = 0; r < n.length; ++r) {
    const s = n[r].replace(xp, " "), i = s.indexOf("="), a = vi(i < 0 ? s : s.slice(0, i)), o = i < 0 ? null : vi(s.slice(i + 1));
    if (a in t) {
      let l = t[a];
      xn(l) || (l = t[a] = [l]), l.push(o);
    } else t[a] = o;
  }
  return t;
}
function Sc(e) {
  let t = "";
  for (let n in e) {
    const r = e[n];
    if (n = ly(n), r == null) {
      r !== void 0 && (t += (t.length ? "&" : "") + n);
      continue;
    }
    (xn(r) ? r.map((s) => s && bl(s)) : [r && bl(r)]).forEach((s) => {
      s !== void 0 && (t += (t.length ? "&" : "") + n, s != null && (t += "=" + s));
    });
  }
  return t;
}
function Ay(e) {
  const t = {};
  for (const n in e) {
    const r = e[n];
    r !== void 0 && (t[n] = xn(r) ? r.map((s) => s == null ? null : "" + s) : r == null ? r : "" + r);
  }
  return t;
}
const Ry = Symbol(""), Pc = Symbol(""), so = Symbol(""), iu = Symbol(""), wl = Symbol("");
function zs() {
  let e = [];
  function t(r) {
    return e.push(r), () => {
      const s = e.indexOf(r);
      s > -1 && e.splice(s, 1);
    };
  }
  function n() {
    e = [];
  }
  return {
    add: t,
    list: () => e.slice(),
    reset: n
  };
}
function yr(e, t, n, r, s, i = (a) => a()) {
  const a = r && (r.enterCallbacks[s] = r.enterCallbacks[s] || []);
  return () => new Promise((o, l) => {
    const u = (f) => {
      f === !1 ? l(Rs(gt.NAVIGATION_ABORTED, {
        from: n,
        to: t
      })) : f instanceof Error ? l(f) : Py(f) ? l(Rs(gt.NAVIGATION_GUARD_REDIRECT, {
        from: t,
        to: f
      })) : (a && r.enterCallbacks[s] === a && typeof f == "function" && a.push(f), o());
    }, c = i(() => e.call(r && r.instances[s], t, n, u));
    let d = Promise.resolve(c);
    e.length < 3 && (d = d.then(u)), d.catch((f) => l(f));
  });
}
function No(e, t, n, r, s = (i) => i()) {
  const i = [];
  for (const a of e)
    for (const o in a.components) {
      let l = a.components[o];
      if (!(t !== "beforeRouteEnter" && !a.instances[o]))
        if (Sp(l)) {
          const u = (l.__vccOpts || l)[t];
          u && i.push(yr(u, n, r, a, o, s));
        } else {
          let u = l();
          i.push(() => u.then((c) => {
            if (!c) throw new Error(`Couldn't resolve component "${o}" at "${a.path}"`);
            const d = Zg(c) ? c.default : c;
            a.mods[o] = c, a.components[o] = d;
            const f = (d.__vccOpts || d)[t];
            return f && yr(f, n, r, a, o, s)();
          }));
        }
    }
  return i;
}
function Ty(e, t) {
  const n = [], r = [], s = [], i = Math.max(t.matched.length, e.matched.length);
  for (let a = 0; a < i; a++) {
    const o = t.matched[a];
    o && (e.matched.find((u) => As(u, o)) ? r.push(o) : n.push(o));
    const l = e.matched[a];
    l && (t.matched.find((u) => As(u, l)) || s.push(l));
  }
  return [
    n,
    r,
    s
  ];
}
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
let Ey = () => location.protocol + "//" + location.host;
function Mp(e, t) {
  const { pathname: n, search: r, hash: s } = t, i = e.indexOf("#");
  if (i > -1) {
    let a = s.includes(e.slice(i)) ? e.slice(i).length : 1, o = s.slice(a);
    return o[0] !== "/" && (o = "/" + o), _c(o, "");
  }
  return _c(n, e) + r + s;
}
function My(e, t, n, r) {
  let s = [], i = [], a = null;
  const o = ({ state: f }) => {
    const p = Mp(e, location), y = n.value, g = t.value;
    let b = 0;
    if (f) {
      if (n.value = p, t.value = f, a && a === y) {
        a = null;
        return;
      }
      b = g ? f.position - g.position : 0;
    } else r(p);
    s.forEach((P) => {
      P(n.value, y, {
        delta: b,
        type: _l.pop,
        direction: b ? b > 0 ? Bo.forward : Bo.back : Bo.unknown
      });
    });
  };
  function l() {
    a = n.value;
  }
  function u(f) {
    s.push(f);
    const p = () => {
      const y = s.indexOf(f);
      y > -1 && s.splice(y, 1);
    };
    return i.push(p), p;
  }
  function c() {
    if (document.visibilityState === "hidden") {
      const { history: f } = window;
      if (!f.state) return;
      f.replaceState(nt({}, f.state, { scroll: ro() }), "");
    }
  }
  function d() {
    for (const f of i) f();
    i = [], window.removeEventListener("popstate", o), window.removeEventListener("pagehide", c), document.removeEventListener("visibilitychange", c);
  }
  return window.addEventListener("popstate", o), window.addEventListener("pagehide", c), document.addEventListener("visibilitychange", c), {
    pauseListeners: l,
    listen: u,
    destroy: d
  };
}
function xc(e, t, n, r = !1, s = !1) {
  return {
    back: e,
    current: t,
    forward: n,
    replaced: r,
    position: window.history.length,
    scroll: s ? ro() : null
  };
}
function Oy(e) {
  const { history: t, location: n } = window, r = { value: Mp(e, n) }, s = { value: t.state };
  s.value || i(r.value, {
    back: null,
    current: r.value,
    forward: null,
    position: t.length - 1,
    replaced: !0,
    scroll: null
  }, !0);
  function i(l, u, c) {
    const d = e.indexOf("#"), f = d > -1 ? (n.host && document.querySelector("base") ? e : e.slice(d)) + l : Ey() + e + l;
    try {
      t[c ? "replaceState" : "pushState"](u, "", f), s.value = u;
    } catch (p) {
      console.error(p), n[c ? "replace" : "assign"](f);
    }
  }
  function a(l, u) {
    i(l, nt({}, t.state, xc(s.value.back, l, s.value.forward, !0), u, { position: s.value.position }), !0), r.value = l;
  }
  function o(l, u) {
    const c = nt({}, s.value, t.state, {
      forward: l,
      scroll: ro()
    });
    i(c.current, c, !0), i(l, nt({}, xc(r.value, l, null), { position: c.position + 1 }, u), !1), r.value = l;
  }
  return {
    location: r,
    state: s,
    push: o,
    replace: a
  };
}
function $y(e) {
  e = gy(e);
  const t = Oy(e), n = My(e, t.state, t.location, t.replace);
  function r(i, a = !0) {
    a || n.pauseListeners(), history.go(i);
  }
  const s = nt({
    location: "",
    base: e,
    go: r,
    createHref: by.bind(null, e)
  }, t, n);
  return Object.defineProperty(s, "location", {
    enumerable: !0,
    get: () => t.location.value
  }), Object.defineProperty(s, "state", {
    enumerable: !0,
    get: () => t.state.value
  }), s;
}
function Dy(e) {
  return e = location.host ? e || location.pathname + location.search : "", e.includes("#") || (e += "#"), $y(e);
}
let Wr = /* @__PURE__ */ (function(e) {
  return e[e.Static = 0] = "Static", e[e.Param = 1] = "Param", e[e.Group = 2] = "Group", e;
})({});
var Pt = /* @__PURE__ */ (function(e) {
  return e[e.Static = 0] = "Static", e[e.Param = 1] = "Param", e[e.ParamRegExp = 2] = "ParamRegExp", e[e.ParamRegExpEnd = 3] = "ParamRegExpEnd", e[e.EscapeNext = 4] = "EscapeNext", e;
})(Pt || {});
const qy = {
  type: Wr.Static,
  value: ""
}, By = /[a-zA-Z0-9_]/;
function Ny(e) {
  if (!e) return [[]];
  if (e === "/") return [[qy]];
  if (!e.startsWith("/")) throw new Error(`Invalid path "${e}"`);
  function t(p) {
    throw new Error(`ERR (${n})/"${u}": ${p}`);
  }
  let n = Pt.Static, r = n;
  const s = [];
  let i;
  function a() {
    i && s.push(i), i = [];
  }
  let o = 0, l, u = "", c = "";
  function d() {
    u && (n === Pt.Static ? i.push({
      type: Wr.Static,
      value: u
    }) : n === Pt.Param || n === Pt.ParamRegExp || n === Pt.ParamRegExpEnd ? (i.length > 1 && (l === "*" || l === "+") && t(`A repeatable param (${u}) must be alone in its segment. eg: '/:ids+.`), i.push({
      type: Wr.Param,
      value: u,
      regexp: c,
      repeatable: l === "*" || l === "+",
      optional: l === "*" || l === "?"
    })) : t("Invalid state to consume buffer"), u = "");
  }
  function f() {
    u += l;
  }
  for (; o < e.length; ) {
    if (l = e[o++], l === "\\" && n !== Pt.ParamRegExp) {
      r = n, n = Pt.EscapeNext;
      continue;
    }
    switch (n) {
      case Pt.Static:
        l === "/" ? (u && d(), a()) : l === ":" ? (d(), n = Pt.Param) : f();
        break;
      case Pt.EscapeNext:
        f(), n = r;
        break;
      case Pt.Param:
        l === "(" ? n = Pt.ParamRegExp : By.test(l) ? f() : (d(), n = Pt.Static, l !== "*" && l !== "?" && l !== "+" && o--);
        break;
      case Pt.ParamRegExp:
        l === ")" ? c[c.length - 1] == "\\" ? c = c.slice(0, -1) + l : n = Pt.ParamRegExpEnd : c += l;
        break;
      case Pt.ParamRegExpEnd:
        d(), n = Pt.Static, l !== "*" && l !== "?" && l !== "+" && o--, c = "";
        break;
      default:
        t("Unknown state");
        break;
    }
  }
  return n === Pt.ParamRegExp && t(`Unfinished custom RegExp for param "${u}"`), d(), a(), s;
}
const Cc = "[^/]+?", Fy = {
  sensitive: !1,
  strict: !1,
  start: !0,
  end: !0
};
var Ht = /* @__PURE__ */ (function(e) {
  return e[e._multiplier = 10] = "_multiplier", e[e.Root = 90] = "Root", e[e.Segment = 40] = "Segment", e[e.SubSegment = 30] = "SubSegment", e[e.Static = 40] = "Static", e[e.Dynamic = 20] = "Dynamic", e[e.BonusCustomRegExp = 10] = "BonusCustomRegExp", e[e.BonusWildcard = -50] = "BonusWildcard", e[e.BonusRepeatable = -20] = "BonusRepeatable", e[e.BonusOptional = -8] = "BonusOptional", e[e.BonusStrict = 0.7000000000000001] = "BonusStrict", e[e.BonusCaseSensitive = 0.25] = "BonusCaseSensitive", e;
})(Ht || {});
const Ly = /[.+*?^${}()[\]/\\]/g;
function Vy(e, t) {
  const n = nt({}, Fy, t), r = [];
  let s = n.start ? "^" : "";
  const i = [];
  for (const u of e) {
    const c = u.length ? [] : [Ht.Root];
    n.strict && !u.length && (s += "/");
    for (let d = 0; d < u.length; d++) {
      const f = u[d];
      let p = Ht.Segment + (n.sensitive ? Ht.BonusCaseSensitive : 0);
      if (f.type === Wr.Static)
        d || (s += "/"), s += f.value.replace(Ly, "\\$&"), p += Ht.Static;
      else if (f.type === Wr.Param) {
        const { value: y, repeatable: g, optional: b, regexp: P } = f;
        i.push({
          name: y,
          repeatable: g,
          optional: b
        });
        const I = P || Cc;
        if (I !== Cc) {
          p += Ht.BonusCustomRegExp;
          try {
            `${I}`;
          } catch (T) {
            throw new Error(`Invalid custom RegExp for param "${y}" (${I}): ` + T.message);
          }
        }
        let R = g ? `((?:${I})(?:/(?:${I}))*)` : `(${I})`;
        d || (R = b && u.length < 2 ? `(?:/${R})` : "/" + R), b && (R += "?"), s += R, p += Ht.Dynamic, b && (p += Ht.BonusOptional), g && (p += Ht.BonusRepeatable), I === ".*" && (p += Ht.BonusWildcard);
      }
      c.push(p);
    }
    r.push(c);
  }
  if (n.strict && n.end) {
    const u = r.length - 1;
    r[u][r[u].length - 1] += Ht.BonusStrict;
  }
  n.strict || (s += "/?"), n.end ? s += "$" : n.strict && !s.endsWith("/") && (s += "(?:/|$)");
  const a = new RegExp(s, n.sensitive ? "" : "i");
  function o(u) {
    const c = u.match(a), d = {};
    if (!c) return null;
    for (let f = 1; f < c.length; f++) {
      const p = c[f] || "", y = i[f - 1];
      d[y.name] = p && y.repeatable ? p.split("/") : p;
    }
    return d;
  }
  function l(u) {
    let c = "", d = !1;
    for (const f of e) {
      (!d || !c.endsWith("/")) && (c += "/"), d = !1;
      for (const p of f) if (p.type === Wr.Static) c += p.value;
      else if (p.type === Wr.Param) {
        const { value: y, repeatable: g, optional: b } = p, P = y in u ? u[y] : "";
        if (xn(P) && !g) throw new Error(`Provided param "${y}" is an array but it is not repeatable (* or + modifiers)`);
        const I = xn(P) ? P.join("/") : P;
        if (!I) if (b)
          f.length < 2 && (c.endsWith("/") ? c = c.slice(0, -1) : d = !0);
        else throw new Error(`Missing required param "${y}"`);
        c += I;
      }
    }
    return c || "/";
  }
  return {
    re: a,
    score: r,
    keys: i,
    parse: o,
    stringify: l
  };
}
function Uy(e, t) {
  let n = 0;
  for (; n < e.length && n < t.length; ) {
    const r = t[n] - e[n];
    if (r) return r;
    n++;
  }
  return e.length < t.length ? e.length === 1 && e[0] === Ht.Static + Ht.Segment ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === Ht.Static + Ht.Segment ? 1 : -1 : 0;
}
function Op(e, t) {
  let n = 0;
  const r = e.score, s = t.score;
  for (; n < r.length && n < s.length; ) {
    const i = Uy(r[n], s[n]);
    if (i) return i;
    n++;
  }
  if (Math.abs(s.length - r.length) === 1) {
    if (kc(r)) return 1;
    if (kc(s)) return -1;
  }
  return s.length - r.length;
}
function kc(e) {
  const t = e[e.length - 1];
  return e.length > 0 && t[t.length - 1] < 0;
}
const Gy = {
  strict: !1,
  end: !0,
  sensitive: !1
};
function Hy(e, t, n) {
  const r = Vy(Ny(e.path), n), s = nt(r, {
    record: e,
    parent: t,
    children: [],
    alias: []
  });
  return t && !s.record.aliasOf == !t.record.aliasOf && t.children.push(s), s;
}
function jy(e, t) {
  const n = [], r = /* @__PURE__ */ new Map();
  t = bc(Gy, t);
  function s(d) {
    return r.get(d);
  }
  function i(d, f, p) {
    const y = !p, g = Rc(d);
    g.aliasOf = p && p.record;
    const b = bc(t, d), P = [g];
    if ("alias" in d) {
      const T = typeof d.alias == "string" ? [d.alias] : d.alias;
      for (const U of T) P.push(Rc(nt({}, g, {
        components: p ? p.record.components : g.components,
        path: U,
        aliasOf: p ? p.record : g
      })));
    }
    let I, R;
    for (const T of P) {
      const { path: U } = T;
      if (f && U[0] !== "/") {
        const J = f.record.path, O = J[J.length - 1] === "/" ? "" : "/";
        T.path = f.record.path + (U && O + U);
      }
      if (I = Hy(T, f, b), p ? p.alias.push(I) : (R = R || I, R !== I && R.alias.push(I), y && d.name && !Tc(I) && a(d.name)), $p(I) && l(I), g.children) {
        const J = g.children;
        for (let O = 0; O < J.length; O++) i(J[O], I, p && p.children[O]);
      }
      p = p || I;
    }
    return R ? () => {
      a(R);
    } : li;
  }
  function a(d) {
    if (Tp(d)) {
      const f = r.get(d);
      f && (r.delete(d), n.splice(n.indexOf(f), 1), f.children.forEach(a), f.alias.forEach(a));
    } else {
      const f = n.indexOf(d);
      f > -1 && (n.splice(f, 1), d.record.name && r.delete(d.record.name), d.children.forEach(a), d.alias.forEach(a));
    }
  }
  function o() {
    return n;
  }
  function l(d) {
    const f = Wy(d, n);
    n.splice(f, 0, d), d.record.name && !Tc(d) && r.set(d.record.name, d);
  }
  function u(d, f) {
    let p, y = {}, g, b;
    if ("name" in d && d.name) {
      if (p = r.get(d.name), !p) throw Rs(gt.MATCHER_NOT_FOUND, { location: d });
      b = p.record.name, y = nt(Ac(f.params, p.keys.filter((R) => !R.optional).concat(p.parent ? p.parent.keys.filter((R) => R.optional) : []).map((R) => R.name)), d.params && Ac(d.params, p.keys.map((R) => R.name))), g = p.stringify(y);
    } else if (d.path != null)
      g = d.path, p = n.find((R) => R.re.test(g)), p && (y = p.parse(g), b = p.record.name);
    else {
      if (p = f.name ? r.get(f.name) : n.find((R) => R.re.test(f.path)), !p) throw Rs(gt.MATCHER_NOT_FOUND, {
        location: d,
        currentLocation: f
      });
      b = p.record.name, y = nt({}, f.params, d.params), g = p.stringify(y);
    }
    const P = [];
    let I = p;
    for (; I; )
      P.unshift(I.record), I = I.parent;
    return {
      name: b,
      path: g,
      params: y,
      matched: P,
      meta: Ky(P)
    };
  }
  e.forEach((d) => i(d));
  function c() {
    n.length = 0, r.clear();
  }
  return {
    addRoute: i,
    resolve: u,
    removeRoute: a,
    clearRoutes: c,
    getRoutes: o,
    getRecordMatcher: s
  };
}
function Ac(e, t) {
  const n = {};
  for (const r of t) r in e && (n[r] = e[r]);
  return n;
}
function Rc(e) {
  const t = {
    path: e.path,
    redirect: e.redirect,
    name: e.name,
    meta: e.meta || {},
    aliasOf: e.aliasOf,
    beforeEnter: e.beforeEnter,
    props: zy(e),
    children: e.children || [],
    instances: {},
    leaveGuards: /* @__PURE__ */ new Set(),
    updateGuards: /* @__PURE__ */ new Set(),
    enterCallbacks: {},
    components: "components" in e ? e.components || null : e.component && { default: e.component }
  };
  return Object.defineProperty(t, "mods", { value: {} }), t;
}
function zy(e) {
  const t = {}, n = e.props || !1;
  if ("component" in e) t.default = n;
  else for (const r in e.components) t[r] = typeof n == "object" ? n[r] : n;
  return t;
}
function Tc(e) {
  for (; e; ) {
    if (e.record.aliasOf) return !0;
    e = e.parent;
  }
  return !1;
}
function Ky(e) {
  return e.reduce((t, n) => nt(t, n.meta), {});
}
function Wy(e, t) {
  let n = 0, r = t.length;
  for (; n !== r; ) {
    const i = n + r >> 1;
    Op(e, t[i]) < 0 ? r = i : n = i + 1;
  }
  const s = Xy(e);
  return s && (r = t.lastIndexOf(s, r - 1)), r;
}
function Xy(e) {
  let t = e;
  for (; t = t.parent; ) if ($p(t) && Op(e, t) === 0) return t;
}
function $p({ record: e }) {
  return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
function Ec(e) {
  const t = Wt(so), n = Wt(iu), r = x(() => {
    const l = h(e.to);
    return t.resolve(l);
  }), s = x(() => {
    const { matched: l } = r.value, { length: u } = l, c = l[u - 1], d = n.matched;
    if (!c || !d.length) return -1;
    const f = d.findIndex(As.bind(null, c));
    if (f > -1) return f;
    const p = Mc(l[u - 2]);
    return u > 1 && Mc(c) === p && d[d.length - 1].path !== p ? d.findIndex(As.bind(null, l[u - 2])) : f;
  }), i = x(() => s.value > -1 && Qy(n.params, r.value.params)), a = x(() => s.value > -1 && s.value === n.matched.length - 1 && Rp(n.params, r.value.params));
  function o(l = {}) {
    if (Jy(l)) {
      const u = t[h(e.replace) ? "replace" : "push"](h(e.to)).catch(li);
      return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => u), u;
    }
    return Promise.resolve();
  }
  return {
    route: r,
    href: x(() => r.value.href),
    isActive: i,
    isExactActive: a,
    navigate: o
  };
}
function Yy(e) {
  return e.length === 1 ? e[0] : e;
}
const Zy = /* @__PURE__ */ $e({
  name: "RouterLink",
  compatConfig: { MODE: 3 },
  props: {
    to: {
      type: [String, Object],
      required: !0
    },
    replace: Boolean,
    activeClass: String,
    exactActiveClass: String,
    custom: Boolean,
    ariaCurrentValue: {
      type: String,
      default: "page"
    },
    viewTransition: Boolean
  },
  useLink: Ec,
  setup(e, { slots: t }) {
    const n = /* @__PURE__ */ Yt(Ec(e)), { options: r } = Wt(so), s = x(() => ({
      [Oc(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
      [Oc(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
    }));
    return () => {
      const i = t.default && Yy(t.default(n));
      return e.custom ? i : cn("a", {
        "aria-current": n.isExactActive ? e.ariaCurrentValue : null,
        href: n.href,
        onClick: n.navigate,
        class: s.value
      }, i);
    };
  }
}), Ts = Zy;
function Jy(e) {
  if (!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) && !e.defaultPrevented && !(e.button !== void 0 && e.button !== 0)) {
    if (e.currentTarget && e.currentTarget.getAttribute) {
      const t = e.currentTarget.getAttribute("target");
      if (/\b_blank\b/i.test(t)) return;
    }
    return e.preventDefault && e.preventDefault(), !0;
  }
}
function Qy(e, t) {
  for (const n in t) {
    const r = t[n], s = e[n];
    if (typeof r == "string") {
      if (r !== s) return !1;
    } else if (!xn(s) || s.length !== r.length || r.some((i, a) => i.valueOf() !== s[a].valueOf())) return !1;
  }
  return !0;
}
function Mc(e) {
  return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
const Oc = (e, t, n) => e ?? t ?? n, e1 = /* @__PURE__ */ $e({
  name: "RouterView",
  inheritAttrs: !1,
  props: {
    name: {
      type: String,
      default: "default"
    },
    route: Object
  },
  compatConfig: { MODE: 3 },
  setup(e, { attrs: t, slots: n }) {
    const r = Wt(wl), s = x(() => e.route || r.value), i = Wt(Pc, 0), a = x(() => {
      let u = h(i);
      const { matched: c } = s.value;
      let d;
      for (; (d = c[u]) && !d.components; ) u++;
      return u;
    }), o = x(() => s.value.matched[a.value]);
    _s(Pc, x(() => a.value + 1)), _s(Ry, o), _s(wl, s);
    const l = /* @__PURE__ */ F();
    return Ae(() => [
      l.value,
      o.value,
      e.name
    ], ([u, c, d], [f, p, y]) => {
      c && (c.instances[d] = u, p && p !== c && u && u === f && (c.leaveGuards.size || (c.leaveGuards = p.leaveGuards), c.updateGuards.size || (c.updateGuards = p.updateGuards))), u && c && (!p || !As(c, p) || !f) && (c.enterCallbacks[d] || []).forEach((g) => g(u));
    }, { flush: "post" }), () => {
      const u = s.value, c = e.name, d = o.value, f = d && d.components[c];
      if (!f) return $c(n.default, {
        Component: f,
        route: u
      });
      const p = d.props[c], y = p ? p === !0 ? u.params : typeof p == "function" ? p(u) : p : null, b = cn(f, nt({}, y, t, {
        onVnodeUnmounted: (P) => {
          P.component.isUnmounted && (d.instances[c] = null);
        },
        ref: l
      }));
      return $c(n.default, {
        Component: b,
        route: u
      }) || b;
    };
  }
});
function $c(e, t) {
  if (!e) return null;
  const n = e(t);
  return n.length === 1 ? n[0] : n;
}
const Dp = e1;
function t1(e) {
  const t = jy(e.routes, e), n = e.parseQuery || ky, r = e.stringifyQuery || Sc, s = e.history, i = zs(), a = zs(), o = zs(), l = /* @__PURE__ */ Ka(fr);
  let u = fr;
  gs && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
  const c = Do.bind(null, (G) => "" + G), d = Do.bind(null, cy), f = Do.bind(null, vi);
  function p(G, ue) {
    let se, xe;
    return Tp(G) ? (se = t.getRecordMatcher(G), xe = ue) : xe = G, t.addRoute(xe, se);
  }
  function y(G) {
    const ue = t.getRecordMatcher(G);
    ue && t.removeRoute(ue);
  }
  function g() {
    return t.getRoutes().map((G) => G.record);
  }
  function b(G) {
    return !!t.getRecordMatcher(G);
  }
  function P(G, ue) {
    if (ue = nt({}, ue || l.value), typeof G == "string") {
      const A = qo(n, G, ue.path), L = t.resolve({ path: A.path }, ue), W = s.createHref(A.fullPath);
      return nt(A, L, {
        params: f(L.params),
        hash: vi(A.hash),
        redirectedFrom: void 0,
        href: W
      });
    }
    let se;
    if (G.path != null)
      se = nt({}, G, { path: qo(n, G.path, ue.path).path });
    else {
      const A = nt({}, G.params);
      for (const L in A) A[L] == null && delete A[L];
      se = nt({}, G, { params: d(A) }), ue.params = d(ue.params);
    }
    const xe = t.resolve(se, ue), _ = G.hash || "";
    xe.params = c(f(xe.params));
    const w = py(r, nt({}, G, {
      hash: oy(_),
      path: xe.path
    })), C = s.createHref(w);
    return nt({
      fullPath: w,
      hash: _,
      query: r === Sc ? Ay(G.query) : G.query || {}
    }, xe, {
      redirectedFrom: void 0,
      href: C
    });
  }
  function I(G) {
    return typeof G == "string" ? qo(n, G, l.value.path) : nt({}, G);
  }
  function R(G, ue) {
    if (u !== G) return Rs(gt.NAVIGATION_CANCELLED, {
      from: ue,
      to: G
    });
  }
  function T(G) {
    return O(G);
  }
  function U(G) {
    return T(nt(I(G), { replace: !0 }));
  }
  function J(G, ue) {
    const se = G.matched[G.matched.length - 1];
    if (se && se.redirect) {
      const { redirect: xe } = se;
      let _ = typeof xe == "function" ? xe(G, ue) : xe;
      return typeof _ == "string" && (_ = _.includes("?") || _.includes("#") ? _ = I(_) : { path: _ }, _.params = {}), nt({
        query: G.query,
        hash: G.hash,
        params: _.path != null ? {} : G.params
      }, _);
    }
  }
  function O(G, ue) {
    const se = u = P(G), xe = l.value, _ = G.state, w = G.force, C = G.replace === !0, A = J(se, xe);
    if (A) return O(nt(I(A), {
      state: typeof A == "object" ? nt({}, _, A.state) : _,
      force: w,
      replace: C
    }), ue || se);
    const L = se;
    L.redirectedFrom = ue;
    let W;
    return !w && my(r, xe, se) && (W = Rs(gt.NAVIGATION_DUPLICATED, {
      to: L,
      from: xe
    }), Be(xe, xe, !0, !1)), (W ? Promise.resolve(W) : q(L, xe)).catch((le) => zn(le) ? zn(le, gt.NAVIGATION_GUARD_REDIRECT) ? le : de(le) : X(le, L, xe)).then((le) => {
      if (le) {
        if (zn(le, gt.NAVIGATION_GUARD_REDIRECT))
          return O(nt({ replace: C }, I(le.to), {
            state: typeof le.to == "object" ? nt({}, _, le.to.state) : _,
            force: w
          }), ue || L);
      } else le = Y(L, xe, !0, C, _);
      return K(L, xe, le), le;
    });
  }
  function M(G, ue) {
    const se = R(G, ue);
    return se ? Promise.reject(se) : Promise.resolve();
  }
  function z(G) {
    const ue = Ne.values().next().value;
    return ue && typeof ue.runWithContext == "function" ? ue.runWithContext(G) : G();
  }
  function q(G, ue) {
    let se;
    const [xe, _, w] = Ty(G, ue);
    se = No(xe.reverse(), "beforeRouteLeave", G, ue);
    for (const A of xe) A.leaveGuards.forEach((L) => {
      se.push(yr(L, G, ue));
    });
    const C = M.bind(null, G, ue);
    return se.push(C), ke(se).then(() => {
      se = [];
      for (const A of i.list()) se.push(yr(A, G, ue));
      return se.push(C), ke(se);
    }).then(() => {
      se = No(_, "beforeRouteUpdate", G, ue);
      for (const A of _) A.updateGuards.forEach((L) => {
        se.push(yr(L, G, ue));
      });
      return se.push(C), ke(se);
    }).then(() => {
      se = [];
      for (const A of w) if (A.beforeEnter) if (xn(A.beforeEnter)) for (const L of A.beforeEnter) se.push(yr(L, G, ue));
      else se.push(yr(A.beforeEnter, G, ue));
      return se.push(C), ke(se);
    }).then(() => (G.matched.forEach((A) => A.enterCallbacks = {}), se = No(w, "beforeRouteEnter", G, ue, z), se.push(C), ke(se))).then(() => {
      se = [];
      for (const A of a.list()) se.push(yr(A, G, ue));
      return se.push(C), ke(se);
    }).catch((A) => zn(A, gt.NAVIGATION_CANCELLED) ? A : Promise.reject(A));
  }
  function K(G, ue, se) {
    o.list().forEach((xe) => z(() => xe(G, ue, se)));
  }
  function Y(G, ue, se, xe, _) {
    const w = R(G, ue);
    if (w) return w;
    const C = ue === fr, A = gs ? history.state : {};
    se && (xe || C ? s.replace(G.fullPath, nt({ scroll: C && A && A.scroll }, _)) : s.push(G.fullPath, _)), l.value = G, Be(G, ue, se, C), de();
  }
  let ie;
  function ae() {
    ie || (ie = s.listen((G, ue, se) => {
      if (!Me.listening) return;
      const xe = P(G), _ = J(xe, Me.currentRoute.value);
      if (_) {
        O(nt(_, {
          replace: !0,
          force: !0
        }), xe).catch(li);
        return;
      }
      u = xe;
      const w = l.value;
      gs && wy(wc(w.fullPath, se.delta), ro()), q(xe, w).catch((C) => zn(C, gt.NAVIGATION_ABORTED | gt.NAVIGATION_CANCELLED) ? C : zn(C, gt.NAVIGATION_GUARD_REDIRECT) ? (O(nt(I(C.to), { force: !0 }), xe).then((A) => {
        zn(A, gt.NAVIGATION_ABORTED | gt.NAVIGATION_DUPLICATED) && !se.delta && se.type === _l.pop && s.go(-1, !1);
      }).catch(li), Promise.reject()) : (se.delta && s.go(-se.delta, !1), X(C, xe, w))).then((C) => {
        C = C || Y(xe, w, !1), C && (se.delta && !zn(C, gt.NAVIGATION_CANCELLED) ? s.go(-se.delta, !1) : se.type === _l.pop && zn(C, gt.NAVIGATION_ABORTED | gt.NAVIGATION_DUPLICATED) && s.go(-1, !1)), K(xe, w, C);
      }).catch(li);
    }));
  }
  let k = zs(), D = zs(), E;
  function X(G, ue, se) {
    de(G);
    const xe = D.list();
    return xe.length ? xe.forEach((_) => _(G, ue, se)) : console.error(G), Promise.reject(G);
  }
  function _e() {
    return E && l.value !== fr ? Promise.resolve() : new Promise((G, ue) => {
      k.add([G, ue]);
    });
  }
  function de(G) {
    return E || (E = !G, ae(), k.list().forEach(([ue, se]) => G ? se(G) : ue()), k.reset()), G;
  }
  function Be(G, ue, se, xe) {
    const { scrollBehavior: _ } = e;
    if (!gs || !_) return Promise.resolve();
    const w = !se && Sy(wc(G.fullPath, 0)) || (xe || !se) && history.state && history.state.scroll || null;
    return rt().then(() => _(G, ue, w)).then((C) => C && Iy(C)).catch((C) => X(C, G, ue));
  }
  const Ie = (G) => s.go(G);
  let Pe;
  const Ne = /* @__PURE__ */ new Set(), Me = {
    currentRoute: l,
    listening: !0,
    addRoute: p,
    removeRoute: y,
    clearRoutes: t.clearRoutes,
    hasRoute: b,
    getRoutes: g,
    resolve: P,
    options: e,
    push: T,
    replace: U,
    go: Ie,
    back: () => Ie(-1),
    forward: () => Ie(1),
    beforeEach: i.add,
    beforeResolve: a.add,
    afterEach: o.add,
    onError: D.add,
    isReady: _e,
    install(G) {
      G.component("RouterLink", Ts), G.component("RouterView", Dp), G.config.globalProperties.$router = Me, Object.defineProperty(G.config.globalProperties, "$route", {
        enumerable: !0,
        get: () => h(l)
      }), gs && !Pe && l.value === fr && (Pe = !0, T(s.location).catch((xe) => {
      }));
      const ue = {};
      for (const xe in fr) Object.defineProperty(ue, xe, {
        get: () => l.value[xe],
        enumerable: !0
      });
      G.provide(so, Me), G.provide(iu, /* @__PURE__ */ Cf(ue)), G.provide(wl, l);
      const se = G.unmount;
      Ne.add(G), G.unmount = function() {
        Ne.delete(G), Ne.size < 1 && (u = fr, ie && ie(), ie = null, l.value = fr, Pe = !1, E = !1), se();
      };
    }
  };
  function ke(G) {
    return G.reduce((ue, se) => ue.then(() => z(se)), Promise.resolve());
  }
  return Me;
}
function Ds() {
  return Wt(so);
}
function xi(e) {
  return Wt(iu);
}
const n1 = 150, r1 = 400;
let Mt, Et, ea = "", qp = 0, Bp = -1 / 0;
function s1() {
  const e = Et.getBoundingClientRect(), t = Mt.getBoundingClientRect(), n = 8, r = e.top - t.height - n < 4, s = Math.min(Math.max(4, e.left + e.width / 2 - t.width / 2), innerWidth - t.width - 4);
  Mt.style.left = `${s}px`, Mt.style.top = `${r ? e.bottom + n : e.top - t.height - n}px`, Mt.style.transformOrigin = `${e.left + e.width / 2 - s}px ${r ? "top" : "bottom"}`;
}
function br() {
  clearTimeout(qp), Et && ea && !Et.hasAttribute("title") && Et.setAttribute("title", ea), Et = null, ea = "", Mt != null && Mt.matches(":popover-open") && (Bp = performance.now(), Mt.hidePopover());
}
function Dc(e) {
  var r;
  if (e === Et) return;
  br();
  const t = (r = e.getAttribute("title")) == null ? void 0 : r.trim();
  if (!t) return;
  Et = e, ea = e.getAttribute("title"), e.removeAttribute("title");
  const n = performance.now() - Bp < r1;
  qp = setTimeout(() => {
    if (!(Et != null && Et.isConnected)) return br();
    Mt.textContent = t, Et.querySelector("[data-tip-label]") && i1(t), Mt.toggleAttribute("data-instant", n), Mt.showPopover(), s1();
  }, n ? 0 : n1);
}
function i1(e) {
  const t = document.createElement("b");
  t.textContent = e;
  const n = document.createElement("dl");
  for (const r of Et.querySelectorAll("[data-tip-label]")) {
    const s = document.createElement("i");
    s.style.background = getComputedStyle(r).backgroundColor;
    const i = document.createElement("dt");
    i.append(s, r.dataset.tipLabel);
    const a = document.createElement("dd");
    a.textContent = r.dataset.tipValue, n.append(i, a);
  }
  Mt.replaceChildren(t, n);
}
const qc = (e) => e instanceof Element ? e.closest("[title]") : null, Bc = (e) => e && !e.closest(".p3d");
function a1() {
  typeof document > "u" || !HTMLElement.prototype.showPopover || (Mt = document.createElement("div"), Mt.className = "app-tip", Mt.setAttribute("popover", "manual"), Mt.setAttribute("role", "tooltip"), document.body.append(Mt), document.addEventListener("mouseover", (e) => {
    const t = qc(e.target);
    Bc(t) ? Dc(t) : Et && !Et.contains(e.target) && br();
  }), document.addEventListener("focusin", (e) => {
    const t = qc(e.target);
    Bc(t) && e.target.matches(":focus-visible") && Dc(t);
  }), document.addEventListener("mouseout", (e) => {
    Et && !Et.contains(e.relatedTarget) && br();
  }), document.addEventListener("focusout", br), document.addEventListener("pointerdown", (e) => {
    Et && e.pointerType === "mouse" && br();
  }), document.addEventListener("keydown", (e) => {
    e.key === "Escape" && br();
  }), addEventListener("scroll", br, !0));
}
const o1 = { 2: "²", 3: "³" }, l1 = { 2: "₂", 3: "₃" }, fn = (e) => String(e ?? "").replace(/\u00b5/g, "μ").replace(new RegExp("(?<![A-Za-z0-9_-])(Nm|mm|cm|m)([23])(?![A-Za-z0-9_-])", "g"), (t, n, r) => n + o1[r]).replace(new RegExp("(?<=\\/)s2(?![A-Za-z0-9_-])", "g"), "s²").replace(new RegExp("(?<![A-Za-z0-9_-])(mm)?(H2S|H2O|H2|CO2|SO2|O2|N2|NH3)(?![A-Za-z0-9_-])", "g"), (t, n = "", r) => n + r.replace(/[23]/, (s) => l1[s])).replace(new RegExp("(?<![A-Za-z0-9_-])T2(?==)", "g"), "T²").replace(new RegExp("(?<![A-Za-z_-])um(?![A-Za-z0-9_-])", "g"), "μm").replace(new RegExp("(?<![A-Za-z])(?:DEG C|deg C|degC)(?![A-Za-z])", "g"), "°C");
function Nc(e) {
  return typeof e == "string" ? `'${e}'` : new c1().serialize(e);
}
const u1 = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", Fi = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[u1.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function Fo(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let r = 0;
  for (let s = 0; s < n; s++) {
    const i = e.charCodeAt(s), a = t.charCodeAt(s);
    if (i === a) continue;
    const o = i < 128 && Fi[i] ? Fi[i] : i + 128, l = a < 128 && Fi[a] ? Fi[a] : a + 128;
    if (o !== l) return o < l ? -1 : 1;
    r === 0 && (r = i > a ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : r;
}
const c1 = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      Nu(this, t, /* @__PURE__ */ new Map());
    }
    compare(r, s) {
      const i = typeof r, a = typeof s;
      return i === "string" && a === "string" ? Fo(r, s) : i === "number" && a === "number" ? r - s : Fo(this.serialize(r, !0), this.serialize(s, !0));
    }
    serialize(r, s) {
      if (r === null) return "null";
      switch (typeof r) {
        case "string":
          return s ? r : `'${r}'`;
        case "bigint":
          return `${r}n`;
        case "object":
          return this.$object(r);
        case "function":
          return this.$function(r);
      }
      return String(r);
    }
    serializeObject(r) {
      const s = Object.prototype.toString.call(r);
      if (s !== "[object Object]") return this.serializeBuiltInType(s.length < 10 ? `unknown:${s}` : s.slice(8, -1), r);
      const i = r.constructor, a = i === Object || i === void 0 ? "" : i.name;
      if (a !== "" && globalThis[a] === i) return this.serializeBuiltInType(a, r);
      if ("toJSON" in r && typeof r.toJSON == "function") {
        const u = r.toJSON();
        return a + (u !== null && typeof u == "object" ? this.$object(u) : `(${this.serialize(u)})`);
      }
      const o = Object.keys(r).sort(Fo);
      let l = `${a}{`;
      for (let u = 0; u < o.length; u++) {
        const c = o[u];
        l += `${c}:${this.serialize(r[c])}`, u < o.length - 1 && (l += ",");
      }
      return l + "}";
    }
    serializeBuiltInType(r, s) {
      const i = this["$" + r];
      if (i) return i.call(this, s);
      if (typeof s.entries == "function") return this.serializeObjectEntries(r, s.entries());
      throw new Error(`Cannot serialize ${r}`);
    }
    serializeObjectEntries(r, s) {
      const i = Array.from(s).sort((o, l) => this.compare(o[0], l[0]));
      let a = `${r}{`;
      for (let o = 0; o < i.length; o++) {
        const [l, u] = i[o];
        a += `${this.serialize(l, !0)}:${this.serialize(u)}`, o < i.length - 1 && (a += ",");
      }
      return a + "}";
    }
    $object(r) {
      let s = Us(this, t).get(r);
      return s === void 0 && (Us(this, t).set(r, `#${Us(this, t).size}`), s = this.serializeObject(r), Us(this, t).set(r, s)), s;
    }
    $function(r) {
      const s = Function.prototype.toString.call(r);
      return s.slice(-15) === "[native code] }" ? `${r.name || ""}()[native]` : `${r.name}(${r.length})${s.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(r) {
      let s = "[";
      for (let i = 0; i < r.length; i++)
        s += this.serialize(r[i]), i < r.length - 1 && (s += ",");
      return s + "]";
    }
    $Date(r) {
      try {
        return `Date(${r.toISOString()})`;
      } catch {
        return "Date(null)";
      }
    }
    $ArrayBuffer(r) {
      return `ArrayBuffer[${new Uint8Array(r).join(",")}]`;
    }
    $Set(r) {
      return `Set${this.$Array(Array.from(r).sort((s, i) => this.compare(s, i)))}`;
    }
    $Map(r) {
      return this.serializeObjectEntries("Map", r.entries());
    }
  }
  t = new WeakMap();
  for (const n of [
    "Error",
    "RegExp",
    "URL"
  ]) e.prototype["$" + n] = function(r) {
    return `${n}(${r})`;
  };
  for (const n of [
    "Int8Array",
    "Uint8Array",
    "Uint8ClampedArray",
    "Int16Array",
    "Uint16Array",
    "Int32Array",
    "Uint32Array",
    "Float32Array",
    "Float64Array"
  ]) e.prototype["$" + n] = function(r) {
    return `${n}[${r.join(",")}]`;
  };
  for (const n of ["BigInt64Array", "BigUint64Array"]) e.prototype["$" + n] = function(r) {
    return `${n}[${r.join("n,")}${r.length > 0 ? "n" : ""}]`;
  };
  return e;
})();
function d1(e, t) {
  return e === t || Nc(e) === Nc(t);
}
function Fc(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
function qt(e, t) {
  const n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
  return [(a) => {
    const o = Wt(r, a);
    if (o || o === null) return o;
    throw new Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (a) => (_s(r, a), a)];
}
function kt() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function au(e, t, n) {
  const r = n.originalEvent.target, s = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(s);
}
function Lc(e) {
  return e == null;
}
function qs(e, t) {
  return La() ? (Kl(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function f1() {
  const e = /* @__PURE__ */ new Set(), t = (i) => {
    e.delete(i);
  };
  return {
    on: (i) => {
      e.add(i);
      const a = () => t(i);
      return qs(a), { off: a };
    },
    off: t,
    trigger: (...i) => Promise.all(Array.from(e).map((a) => a(...i))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function p1(e) {
  let t = !1, n;
  const r = Fa(!0);
  return ((...s) => (t || (n = r.run(() => e(...s)), t = !0), n));
}
const Cn = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const m1 = (e) => typeof e < "u", h1 = Object.prototype.toString, v1 = (e) => h1.call(e) === "[object Object]", Vc = /* @__PURE__ */ g1();
function g1() {
  var e, t, n;
  return Cn && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Lo(e) {
  return Array.isArray(e) ? e : [e];
}
function y1(e) {
  return hn();
}
// @__NO_SIDE_EFFECTS__
function Np(e) {
  if (!Cn) return e;
  let t = 0, n, r;
  const s = () => {
    t -= 1, r && t <= 0 && (r.stop(), n = void 0, r = void 0);
  };
  return ((...i) => (t += 1, r || (r = Fa(!0), n = r.run(() => e(...i))), qs(s), n));
}
function b1(e) {
  return /* @__PURE__ */ Yt(/* @__PURE__ */ We(e) ? new Proxy({}, {
    get(t, n, r) {
      return h(Reflect.get(e.value, n, r));
    },
    set(t, n, r) {
      return /* @__PURE__ */ We(e.value[n]) && !/* @__PURE__ */ We(r) ? e.value[n].value = r : e.value[n] = r, !0;
    },
    deleteProperty(t, n) {
      return Reflect.deleteProperty(e.value, n);
    },
    has(t, n) {
      return Reflect.has(e.value, n);
    },
    ownKeys() {
      return Object.keys(e.value);
    },
    getOwnPropertyDescriptor() {
      return {
        enumerable: !0,
        configurable: !0
      };
    }
  }) : e);
}
function _1(e) {
  return b1(x(e));
}
function ou(e, ...t) {
  const n = t.flat(), r = n[0];
  return _1(() => Object.fromEntries(typeof r == "function" ? Object.entries(/* @__PURE__ */ sn(e)).filter(([s, i]) => !r(ht(i), s)) : Object.entries(/* @__PURE__ */ sn(e)).filter((s) => !n.includes(s[0]))));
}
function Fp(e, t = 1e4) {
  return Qh((n, r) => {
    let s = ht(e), i;
    const a = () => setTimeout(() => {
      s = ht(e), r();
    }, ht(t));
    return qs(() => {
      clearTimeout(i);
    }), {
      get() {
        return n(), s;
      },
      set(o) {
        s = o, r(), clearTimeout(i), i = a();
      }
    };
  });
}
function I1(e, t) {
  y1() && Jt(e, t);
}
function Lp(e, t, n = {}) {
  const { immediate: r = !0, immediateCallback: s = !1 } = n, i = /* @__PURE__ */ Ka(!1);
  let a;
  function o() {
    a && (clearTimeout(a), a = void 0);
  }
  function l() {
    i.value = !1, o();
  }
  function u(...c) {
    s && e(), o(), i.value = !0, a = setTimeout(() => {
      i.value = !1, a = void 0, e(...c);
    }, ht(t));
  }
  return r && (i.value = !0, Cn && u()), qs(l), {
    isPending: /* @__PURE__ */ Vr(i),
    start: u,
    stop: l
  };
}
function w1(e, t, n) {
  return Ae(e, t, {
    ...n,
    immediate: !0
  });
}
const io = Cn ? window : void 0;
function Un(e) {
  var t;
  const n = ht(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function ns(...e) {
  const t = (r, s, i, a) => (r.addEventListener(s, i, a), () => r.removeEventListener(s, i, a)), n = x(() => {
    const r = Lo(ht(e[0])).filter((s) => s != null);
    return r.every((s) => typeof s != "string") ? r : void 0;
  });
  return w1(() => {
    var r, s;
    return [
      (r = (s = n.value) === null || s === void 0 ? void 0 : s.map((i) => Un(i))) !== null && r !== void 0 ? r : [io].filter((i) => i != null),
      Lo(ht(n.value ? e[1] : e[0])),
      Lo(h(n.value ? e[2] : e[1])),
      ht(n.value ? e[3] : e[2])
    ];
  }, ([r, s, i, a], o, l) => {
    if (!(r != null && r.length) || !(s != null && s.length) || !(i != null && i.length)) return;
    const u = v1(a) ? { ...a } : a, c = r.flatMap((d) => s.flatMap((f) => i.map((p) => t(d, f, p, u))));
    l(() => {
      c.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function Vp() {
  const e = /* @__PURE__ */ Ka(!1), t = hn();
  return t && It(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function S1(e) {
  const t = /* @__PURE__ */ Vp();
  return x(() => (t.value, !!e()));
}
function P1(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function x1(...e) {
  let t, n, r = {};
  e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: s = io, eventName: i = "keydown", passive: a = !1, dedupe: o = !1 } = r, l = P1(t);
  return ns(s, i, (c) => {
    c.repeat && ht(o) || l(c) && n(c);
  }, a);
}
function C1(e) {
  return JSON.parse(JSON.stringify(e));
}
function k1(e, t, n = {}) {
  const { window: r = io, ...s } = n;
  let i;
  const a = /* @__PURE__ */ S1(() => r && "ResizeObserver" in r), o = () => {
    i && (i.disconnect(), i = void 0);
  }, l = Ae(x(() => {
    const c = ht(e);
    return Array.isArray(c) ? c.map((d) => Un(d)) : [Un(c)];
  }), (c) => {
    if (o(), a.value && r) {
      i = new ResizeObserver(t);
      for (const d of c) d && i.observe(d, s);
    }
  }, {
    immediate: !0,
    flush: "post"
  }), u = () => {
    o(), l();
  };
  return qs(u), {
    isSupported: a,
    stop: u
  };
}
// @__NO_SIDE_EFFECTS__
function Cr(e, t, n, r = {}) {
  var s, i;
  const { clone: a = !1, passive: o = !1, eventName: l, deep: u = !1, defaultValue: c, shouldEmit: d } = r, f = hn(), p = n || (f == null ? void 0 : f.emit) || (f == null || (s = f.$emit) === null || s === void 0 ? void 0 : s.bind(f)) || (f == null || (i = f.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(f == null ? void 0 : f.proxy));
  let y = l;
  t || (t = "modelValue"), y = y || `update:${t.toString()}`;
  const g = (I) => a ? typeof a == "function" ? a(I) : C1(I) : I, b = () => m1(e[t]) ? g(e[t]) : c, P = (I) => {
    d ? d(I) && p(y, I) : p(y, I);
  };
  if (o) {
    const I = /* @__PURE__ */ F(b());
    let R = !1;
    return Ae(() => e[t], (T) => {
      R || (R = !0, I.value = g(T), rt(() => R = !1));
    }), Ae(I, (T) => {
      !R && (T !== e[t] || u) && P(T);
    }, { deep: u }), I;
  } else return x({
    get() {
      return b();
    },
    set(I) {
      P(I);
    }
  });
}
function lu(e) {
  return e ? e.flatMap((t) => t.type === ce ? lu(t.children) : [t]) : [];
}
const A1 = ["INPUT", "TEXTAREA"];
function Uc(e, t, n, r = {}) {
  if (!t || r.enableIgnoredElement && A1.includes(t.nodeName)) return null;
  const { arrowKeyOptions: s = "both", attributeName: i = "[data-reka-collection-item]", itemsArray: a = [], loop: o = !0, dir: l = "ltr", preventScroll: u = !0, focus: c = !1 } = r, [d, f, p, y, g, b] = [
    e.key === "ArrowRight",
    e.key === "ArrowLeft",
    e.key === "ArrowUp",
    e.key === "ArrowDown",
    e.key === "Home",
    e.key === "End"
  ], P = p || y, I = d || f;
  if (!g && !b && (!P && !I || s === "vertical" && I || s === "horizontal" && P)) return null;
  const R = n ? Array.from(n.querySelectorAll(i)) : a;
  if (!R.length) return null;
  u && e.preventDefault();
  let T = null;
  return I || P ? T = Up(R, t, {
    goForward: P ? y : l === "ltr" ? d : f,
    loop: o
  }) : g ? T = R.at(0) || null : b && (T = R.at(-1) || null), c && (T == null || T.focus()), T;
}
function Up(e, t, n, r = e.includes(t) ? e.length : e.length + 1) {
  if (--r === 0) return null;
  const s = e.indexOf(t);
  let i;
  if (s === -1 ? i = n.goForward ? 0 : e.length - 1 : i = n.goForward ? s + 1 : s - 1, !n.loop && (i < 0 || i >= e.length)) return null;
  const a = (i + e.length) % e.length, o = e[a];
  return o ? o.hasAttribute("disabled") && o.getAttribute("disabled") !== "false" ? Up(e, o, n, r) : o : null;
}
const [Ci] = /* @__PURE__ */ qt("ConfigProvider"), ga = /* @__PURE__ */ new WeakMap();
function Gp(e, t) {
  let n = ga.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, ga.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function Hp(e, t) {
  const n = ga.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (ga.delete(e), e.body.style.pointerEvents = n.original);
}
function Vo(e) {
  if (e === null || typeof e != "object")
    return !1;
  const t = Object.getPrototypeOf(e);
  return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0;
}
function Sl(e, t, n = ".", r) {
  if (!Vo(t))
    return Sl(e, {}, n, r);
  const s = { ...t };
  for (const i of Object.keys(e)) {
    if (i === "__proto__" || i === "constructor")
      continue;
    const a = e[i];
    a != null && (r && r(s, i, a, n) || (Array.isArray(a) && Array.isArray(s[i]) ? s[i] = [...a, ...s[i]] : Vo(a) && Vo(s[i]) ? s[i] = Sl(
      a,
      s[i],
      (n ? `${n}.` : "") + i.toString(),
      r
    ) : s[i] = a));
  }
  return s;
}
function R1(e) {
  return (...t) => (
    // eslint-disable-next-line unicorn/no-array-reduce
    t.reduce((n, r) => Sl(n, r, "", e), {})
  );
}
const jp = R1(), Gc = Symbol("useBodyScrollLock"), T1 = /* @__PURE__ */ Np(() => {
  const e = /* @__PURE__ */ F(/* @__PURE__ */ new Map()), t = /* @__PURE__ */ F(), n = x(() => {
    for (const a of e.value.values()) if (a) return !0;
    return !1;
  }), r = Ci({ scrollBody: /* @__PURE__ */ F(!0) });
  let s = null;
  const i = () => {
    document.body.style.paddingRight = "", document.body.style.marginRight = "", Hp(document, Gc), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", Vc && (s == null || s()), t.value = void 0;
  };
  return Ae(n, (a, o) => {
    var d;
    if (!Cn) return;
    if (!a) {
      o && i();
      return;
    }
    t.value === void 0 && (t.value = document.body.style.overflow);
    const l = window.innerWidth - document.documentElement.clientWidth, u = {
      padding: l,
      margin: 0
    }, c = (d = r.scrollBody) != null && d.value ? typeof r.scrollBody.value == "object" ? jp({
      padding: r.scrollBody.value.padding === !0 ? l : r.scrollBody.value.padding,
      margin: r.scrollBody.value.margin === !0 ? l : r.scrollBody.value.margin
    }, u) : u : {
      padding: 0,
      margin: 0
    };
    l > 0 && (document.body.style.paddingRight = typeof c.padding == "number" ? `${c.padding}px` : String(c.padding), document.body.style.marginRight = typeof c.margin == "number" ? `${c.margin}px` : String(c.margin), document.documentElement.style.setProperty("--scrollbar-width", `${l}px`), document.body.style.overflow = "hidden"), Vc && (s = ns(document, "touchmove", (f) => E1(f), { passive: !1 })), rt(() => {
      n.value && (Gp(document, Gc), document.body.style.overflow = "hidden");
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function uu(e) {
  const t = Math.random().toString(36).substring(2, 7), n = T1();
  n.value.set(t, e ?? !1);
  const r = x({
    get: () => n.value.get(t) ?? !1,
    set: (s) => n.value.set(t, s)
  });
  return I1(() => {
    n.value.delete(t);
  }), r;
}
function zp(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : zp(n);
  }
}
function E1(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && zp(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
function ki(e) {
  const t = Ci({ dir: /* @__PURE__ */ F("ltr") });
  return x(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function Kp(e) {
  const t = hn(), n = t == null ? void 0 : t.type.emits, r = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((s) => {
    r[ni($t(s))] = (...i) => e(s, ...i);
  }), r;
}
let Uo = 0;
function cu() {
  Zt((e) => {
    if (!Cn) return;
    const t = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", t[0] ?? Hc()), document.body.insertAdjacentElement("beforeend", t[1] ?? Hc()), Uo++, e(() => {
      Uo === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((n) => n.remove()), Uo--;
    });
  });
}
function Hc() {
  const e = document.createElement("span");
  return e.setAttribute("data-reka-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
function M1(e) {
  return x(() => {
    var t;
    return ht(e) ? !!((t = Un(e)) != null && t.closest("form")) : !0;
  });
}
function tt() {
  const e = hn(), t = /* @__PURE__ */ F(), n = x(() => r());
  Gf(() => {
    n.value !== r() && Yh(t);
  });
  function r() {
    return t.value && "$el" in t.value && ["#text", "#comment"].includes(t.value.$el.nodeName) ? t.value.$el.nextElementSibling : Un(t);
  }
  const s = Object.assign({}, e.exposed), i = {};
  for (const o in e.props) Object.defineProperty(i, o, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[o]
  });
  if (Object.keys(s).length > 0) for (const o in s) Object.defineProperty(i, o, {
    enumerable: !0,
    configurable: !0,
    get: () => s[o]
  });
  Object.defineProperty(i, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => e.vnode.el
  }), e.exposed = i;
  function a(o) {
    if (t.value = o, !!o && (Object.defineProperty(i, "$el", {
      enumerable: !0,
      configurable: !0,
      get: () => o instanceof Element ? o : o.$el
    }), !(o instanceof Element) && !Object.hasOwn(o, "$el"))) {
      const l = o.$.exposed, u = Object.assign({}, i);
      for (const c in l) Object.defineProperty(u, c, {
        enumerable: !0,
        configurable: !0,
        get: () => l[c]
      });
      e.exposed = u;
    }
  }
  return {
    forwardRef: a,
    currentRef: t,
    currentElement: n
  };
}
function Bs(e) {
  const t = hn(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((s, i) => {
    const a = (t == null ? void 0 : t.type.props[i]).default;
    return a !== void 0 && (s[i] = a), s;
  }, {}), r = /* @__PURE__ */ nv(e);
  return x(() => {
    const s = {}, i = (t == null ? void 0 : t.vnode.props) ?? {};
    return Object.keys(i).forEach((a) => {
      s[$t(a)] = i[a];
    }), Object.keys({
      ...n,
      ...s
    }).reduce((a, o) => (r.value[o] !== void 0 && (a[o] = r.value[o]), a), {});
  });
}
function ar(e, t) {
  const n = Bs(e), r = t ? Kp(t) : {};
  return x(() => ({
    ...n.value,
    ...r
  }));
}
function O1(e, t) {
  const n = Fp(!1, 300);
  qs(() => {
    n.value = !1;
  });
  const r = /* @__PURE__ */ F(null), s = /* @__PURE__ */ f1();
  function i() {
    r.value = null, n.value = !1;
  }
  function a(o, l) {
    if (!l) return;
    const u = o.currentTarget, c = {
      x: o.clientX,
      y: o.clientY
    }, d = $1(c, u.getBoundingClientRect()), f = D1(c, d, 1), p = q1(l.getBoundingClientRect()), y = N1([...f, ...p]);
    r.value = y, n.value = !0;
  }
  return Zt((o) => {
    if (e.value && t.value) {
      const l = e.value, u = t.value, c = (f) => a(f, u), d = (f) => a(f, l);
      l.addEventListener("pointerleave", c), u.addEventListener("pointerleave", d), o(() => {
        l.removeEventListener("pointerleave", c), u.removeEventListener("pointerleave", d);
      });
    }
  }), Zt((o) => {
    var l;
    if (r.value) {
      const u = (d) => {
        var P, I;
        if (!r.value || !(d.target instanceof Element)) return;
        const f = d.target, p = {
          x: d.clientX,
          y: d.clientY
        }, y = ((P = e.value) == null ? void 0 : P.contains(f)) || ((I = t.value) == null ? void 0 : I.contains(f)), g = !B1(p, r.value), b = !!f.closest("[data-grace-area-trigger]");
        y ? i() : (g || b) && (i(), s.trigger());
      }, c = (l = e.value) == null ? void 0 : l.ownerDocument;
      c == null || c.addEventListener("pointermove", u), o(() => c == null ? void 0 : c.removeEventListener("pointermove", u));
    }
  }), {
    isPointerInTransit: n,
    onPointerExit: s.on
  };
}
function $1(e, t) {
  const n = Math.abs(t.top - e.y), r = Math.abs(t.bottom - e.y), s = Math.abs(t.right - e.x), i = Math.abs(t.left - e.x);
  switch (Math.min(n, r, s, i)) {
    case i:
      return "left";
    case s:
      return "right";
    case n:
      return "top";
    case r:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
function D1(e, t, n = 5) {
  const r = [];
  switch (t) {
    case "top":
      r.push({
        x: e.x - n,
        y: e.y + n
      }, {
        x: e.x + n,
        y: e.y + n
      });
      break;
    case "bottom":
      r.push({
        x: e.x - n,
        y: e.y - n
      }, {
        x: e.x + n,
        y: e.y - n
      });
      break;
    case "left":
      r.push({
        x: e.x + n,
        y: e.y - n
      }, {
        x: e.x + n,
        y: e.y + n
      });
      break;
    case "right":
      r.push({
        x: e.x - n,
        y: e.y - n
      }, {
        x: e.x - n,
        y: e.y + n
      });
      break;
  }
  return r;
}
function q1(e) {
  const { top: t, right: n, bottom: r, left: s } = e;
  return [
    {
      x: s,
      y: t
    },
    {
      x: n,
      y: t
    },
    {
      x: n,
      y: r
    },
    {
      x: s,
      y: r
    }
  ];
}
function B1(e, t) {
  const { x: n, y: r } = e;
  let s = !1;
  for (let i = 0, a = t.length - 1; i < t.length; a = i++) {
    const o = t[i].x, l = t[i].y, u = t[a].x, c = t[a].y;
    l > r != c > r && n < (u - o) * (r - l) / (c - l) + o && (s = !s);
  }
  return s;
}
function N1(e) {
  const t = e.slice();
  return t.sort((n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0), F1(t);
}
function F1(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    for (; t.length >= 2; ) {
      const i = t.at(-1), a = t[t.length - 2];
      if ((i.x - a.x) * (s.y - a.y) >= (i.y - a.y) * (s.x - a.x)) t.pop();
      else break;
    }
    t.push(s);
  }
  t.pop();
  const n = [];
  for (let r = e.length - 1; r >= 0; r--) {
    const s = e[r];
    for (; n.length >= 2; ) {
      const i = n.at(-1), a = n[n.length - 2];
      if ((i.x - a.x) * (s.y - a.y) >= (i.y - a.y) * (s.x - a.x)) n.pop();
      else break;
    }
    n.push(s);
  }
  return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n);
}
var L1 = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, ds = /* @__PURE__ */ new WeakMap(), Li = /* @__PURE__ */ new WeakMap(), Vi = {}, Go = 0, Wp = function(e) {
  return e && (e.host || Wp(e.parentNode));
}, V1 = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var r = Wp(n);
    return r && e.contains(r) ? r : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, U1 = function(e, t, n, r) {
  var s = V1(t, Array.isArray(e) ? e : [e]);
  Vi[n] || (Vi[n] = /* @__PURE__ */ new WeakMap());
  var i = Vi[n], a = [], o = /* @__PURE__ */ new Set(), l = new Set(s), u = function(d) {
    !d || o.has(d) || (o.add(d), u(d.parentNode));
  };
  s.forEach(u);
  var c = function(d) {
    !d || l.has(d) || Array.prototype.forEach.call(d.children, function(f) {
      if (o.has(f))
        c(f);
      else
        try {
          var p = f.getAttribute(r), y = p !== null && p !== "false", g = (ds.get(f) || 0) + 1, b = (i.get(f) || 0) + 1;
          ds.set(f, g), i.set(f, b), a.push(f), g === 1 && y && Li.set(f, !0), b === 1 && f.setAttribute(n, "true"), y || f.setAttribute(r, "true");
        } catch (P) {
          console.error("aria-hidden: cannot operate on ", f, P);
        }
    });
  };
  return c(t), o.clear(), Go++, function() {
    a.forEach(function(d) {
      var f = ds.get(d) - 1, p = i.get(d) - 1;
      ds.set(d, f), i.set(d, p), f || (Li.has(d) || d.removeAttribute(r), Li.delete(d)), p || d.removeAttribute(n);
    }), Go--, Go || (ds = /* @__PURE__ */ new WeakMap(), ds = /* @__PURE__ */ new WeakMap(), Li = /* @__PURE__ */ new WeakMap(), Vi = {});
  };
}, G1 = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var r = Array.from(Array.isArray(e) ? e : [e]), s = L1(e);
  return s ? (r.push.apply(r, Array.from(s.querySelectorAll("[aria-live], script"))), U1(r, s, n, "aria-hidden")) : function() {
    return null;
  };
};
function du(e) {
  let t;
  Ae(() => Un(e), (n) => {
    let r = !1;
    try {
      r = !!(n != null && n.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    n && !r ? t = G1(n) : t && t();
  }), Er(() => {
    t && t();
  });
}
function kr(e, t = "reka") {
  let n;
  const r = Ci({ useId: void 0 });
  return r.useId ? n = r.useId() : n = Sr == null ? void 0 : Sr(), t ? `${t}-${n}` : n;
}
function H1(e) {
  const t = /* @__PURE__ */ F(), n = x(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.width) ?? 0;
  }), r = x(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.height) ?? 0;
  });
  let s;
  return It(() => {
    const i = Un(e);
    i ? (t.value = {
      width: i.offsetWidth,
      height: i.offsetHeight
    }, s = new ResizeObserver((a) => {
      if (!Array.isArray(a) || !a.length) return;
      const o = a[0];
      let l, u;
      if ("borderBoxSize" in o) {
        const c = o.borderBoxSize, d = Array.isArray(c) ? c[0] : c;
        l = d.inlineSize, u = d.blockSize;
      } else
        l = i.offsetWidth, u = i.offsetHeight;
      t.value = {
        width: l,
        height: u
      };
    }), s.observe(i, { box: "border-box" })) : t.value = void 0;
  }), Er(() => {
    s == null || s.disconnect(), s = void 0;
  }), {
    width: n,
    height: r
  };
}
function j1(e, t) {
  const n = /* @__PURE__ */ F(e);
  function r(i) {
    return t[n.value][i] ?? n.value;
  }
  return {
    state: n,
    dispatch: (i) => {
      n.value = r(i);
    }
  };
}
function fu(e) {
  const t = Fp("", 1e3);
  return {
    search: t,
    handleTypeaheadSearch: (s, i) => {
      t.value = t.value + s;
      {
        const a = kt(), o = i.map((f) => {
          var p, y;
          return {
            ...f,
            textValue: ((p = f.value) == null ? void 0 : p.textValue) ?? ((y = f.ref.textContent) == null ? void 0 : y.trim()) ?? ""
          };
        }), l = o.find((f) => f.ref === a), u = o.map((f) => f.textValue), c = z1(u, t.value, l == null ? void 0 : l.textValue), d = o.find((f) => f.textValue === c);
        return d && d.ref.focus(), d == null ? void 0 : d.ref;
      }
    },
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function Xp(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
function z1(e, t, n) {
  const s = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1;
  let a = Xp(e, Math.max(i, 0));
  s.length === 1 && (a = a.filter((u) => u !== n));
  const l = a.find((u) => u.toLowerCase().startsWith(s.toLowerCase()));
  return l !== n ? l : void 0;
}
function K1(e, t) {
  var b;
  const n = /* @__PURE__ */ F({}), r = /* @__PURE__ */ F("none"), s = /* @__PURE__ */ F(e), i = e.value ? "mounted" : "unmounted";
  let a;
  const o = ((b = t.value) == null ? void 0 : b.ownerDocument.defaultView) ?? io, { state: l, dispatch: u } = j1(i, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  }), c = (P) => {
    var I;
    if (Cn) {
      const R = new CustomEvent(P, {
        bubbles: !1,
        cancelable: !1
      });
      (I = t.value) == null || I.dispatchEvent(R);
    }
  };
  Ae(e, async (P, I) => {
    var T;
    const R = I !== P;
    if (await rt(), R) {
      const U = r.value, J = Ui(t.value);
      P ? (u("MOUNT"), c("enter"), J === "none" && c("after-enter")) : J === "none" || J === "undefined" || ((T = n.value) == null ? void 0 : T.display) === "none" ? (u("UNMOUNT"), c("leave"), c("after-leave")) : I && U !== J ? (u("ANIMATION_OUT"), c("leave")) : (u("UNMOUNT"), c("after-leave"));
    }
  }, { immediate: !0 });
  const d = (P) => {
    if (P.target !== t.value) return;
    const I = Ui(t.value), R = I.includes(CSS.escape(P.animationName)), T = l.value === "mounted" ? "enter" : "leave";
    if (R && (c(`after-${T}`), u("ANIMATION_END"), !s.value)) {
      const U = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", a = o == null ? void 0 : o.setTimeout(() => {
        var J;
        ((J = t.value) == null ? void 0 : J.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = U);
      });
    }
    I === "none" && u("ANIMATION_END");
  }, f = (P) => {
    P.target === t.value && (r.value = Ui(t.value));
  }, p = Ae(t, (P, I) => {
    P ? (n.value = getComputedStyle(P), P.addEventListener("animationstart", f), P.addEventListener("animationcancel", d), P.addEventListener("animationend", d)) : (u("ANIMATION_END"), a !== void 0 && (o == null || o.clearTimeout(a)), I == null || I.removeEventListener("animationstart", f), I == null || I.removeEventListener("animationcancel", d), I == null || I.removeEventListener("animationend", d));
  }, { immediate: !0 }), y = Ae(l, () => {
    const P = Ui(t.value);
    r.value = l.value === "mounted" ? P : "none";
  });
  return Er(() => {
    p(), y(), t.value && (t.value.removeEventListener("animationstart", f), t.value.removeEventListener("animationcancel", d), t.value.removeEventListener("animationend", d)), a !== void 0 && (o == null || o.clearTimeout(a));
  }), { isPresent: x(() => ["mounted", "unmountSuspended"].includes(l.value)) };
}
function Ui(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var Ns = /* @__PURE__ */ $e({
  name: "Presence",
  props: {
    present: {
      type: Boolean,
      required: !0
    },
    forceMount: { type: Boolean }
  },
  slots: {},
  setup(e, { slots: t, expose: n }) {
    var u;
    const { present: r, forceMount: s } = /* @__PURE__ */ sn(e), i = /* @__PURE__ */ F(), { isPresent: a } = K1(r, i);
    n({ present: a });
    let o = t.default({ present: a.value });
    o = lu(o || []);
    const l = hn();
    if (o && (o == null ? void 0 : o.length) > 1) {
      const c = (u = l == null ? void 0 : l.parent) != null && u.type.name ? `<${l.parent.type.name} />` : "component";
      throw new Error([
        `Detected an invalid children for \`${c}\` for  \`Presence\` component.`,
        "",
        "Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
        "You can apply a few solutions:",
        ["Provide a single child element so that `presence` directive attach correctly.", "Ensure the first child is an actual element instead of a raw text node or comment node."].map((d) => `  - ${d}`).join(`
`)
      ].join(`
`));
    }
    return () => s.value || r.value || a.value ? cn(t.default({ present: a.value })[0], { ref: (c) => {
      const d = Un(c);
      return typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? i.value = d.firstElementChild : i.value = d), d;
    } }) : null;
  }
});
const Pl = /* @__PURE__ */ $e({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup(e, { attrs: t, slots: n }) {
    return () => {
      var l;
      if (!n.default) return null;
      const r = lu(n.default()), s = r.findIndex((u) => u.type !== an);
      if (s === -1) return r;
      const i = r[s];
      (l = i.props) == null || delete l.ref;
      const a = i.props ? Xe(t, i.props) : t, o = ts({
        ...i,
        props: {}
      }, a);
      return r.length === 1 ? o : (r[s] = o, r);
    };
  }
}), W1 = [
  "area",
  "img",
  "input"
], vt = /* @__PURE__ */ $e({
  name: "Primitive",
  inheritAttrs: !1,
  props: {
    asChild: {
      type: Boolean,
      default: !1
    },
    as: {
      type: [String, Object],
      default: "div"
    }
  },
  setup(e, { attrs: t, slots: n }) {
    const r = e.asChild ? "template" : e.as;
    return typeof r == "string" && W1.includes(r) ? () => cn(r, t) : r !== "template" ? () => cn(e.as, t, { default: n.default }) : () => cn(Pl, t, { default: n.default });
  }
});
function jc() {
  const e = /* @__PURE__ */ F(), t = x(() => {
    var n, r;
    return ["#text", "#comment"].includes((n = e.value) == null ? void 0 : n.$el.nodeName) ? (r = e.value) == null ? void 0 : r.$el.nextElementSibling : Un(e);
  });
  return {
    primitiveElement: e,
    currentElement: t
  };
}
const X1 = "dismissableLayer.pointerDownOutside", Y1 = "dismissableLayer.focusOutside";
function Z1(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Yp(e, t) {
  if (!Z1(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), r = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]"), s = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (r === n || s.indexOf(r) < s.indexOf(n)));
}
function J1(e, t, n = !0) {
  const r = /* @__PURE__ */ F(!1), s = /* @__PURE__ */ F(() => {
  });
  return Zt((i) => {
    var u;
    if (!Cn || !ht(n)) return;
    const a = ((u = t == null ? void 0 : t.value) == null ? void 0 : u.ownerDocument) ?? globalThis.document, o = async (c) => {
      const d = c.target;
      if (!(!(t != null && t.value) || !d)) {
        if (Yp(t.value, d)) {
          a.removeEventListener("click", s.value), r.value = !1;
          return;
        }
        if (c.target && !r.value) {
          let y = function() {
            au(X1, e, p);
          };
          var f = y;
          const p = { originalEvent: c };
          c.pointerType === "touch" ? (a.removeEventListener("click", s.value), s.value = y, a.addEventListener("click", s.value, { once: !0 })) : y();
        } else a.removeEventListener("click", s.value);
        r.value = !1;
      }
    }, l = window.setTimeout(() => {
      a.addEventListener("pointerdown", o);
    }, 0);
    i(() => {
      window.clearTimeout(l), a.removeEventListener("pointerdown", o), a.removeEventListener("click", s.value);
    });
  }), { onPointerDownCapture: () => {
    ht(n) && (r.value = !0);
  } };
}
function Q1(e, t, n = !0) {
  const r = /* @__PURE__ */ F(!1);
  return Zt((s) => {
    var o;
    if (!Cn || !ht(n)) return;
    const i = ((o = t == null ? void 0 : t.value) == null ? void 0 : o.ownerDocument) ?? globalThis.document, a = async (l) => {
      if (!(t != null && t.value)) return;
      await rt(), await rt();
      const u = l.target;
      !t.value || !u || Yp(t.value, u) || l.target && !r.value && au(Y1, e, { originalEvent: l });
    };
    i.addEventListener("focusin", a), s(() => i.removeEventListener("focusin", a));
  }), {
    onFocusCapture: () => {
      ht(n) && (r.value = !0);
    },
    onBlurCapture: () => {
      ht(n) && (r.value = !1);
    }
  };
}
const pr = /* @__PURE__ */ Yt({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
});
var e0 = /* @__PURE__ */ $e({
  __name: "DismissableLayer",
  props: {
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1,
      default: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    },
    present: {
      type: Boolean,
      required: !1,
      default: !0
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "dismiss"
  ],
  setup(e, { emit: t }) {
    const n = e, r = t, { forwardRef: s, currentElement: i } = tt(), a = x(() => {
      var p;
      return ((p = i.value) == null ? void 0 : p.ownerDocument) ?? globalThis.document;
    }), o = x(() => pr.layersRoot), l = x(() => i.value ? Array.from(o.value).indexOf(i.value) : -1), u = x(() => pr.layersWithOutsidePointerEventsDisabled.size > 0), c = x(() => {
      const p = Array.from(o.value), [y] = [...pr.layersWithOutsidePointerEventsDisabled].slice(-1), g = p.indexOf(y);
      return l.value >= g;
    }), d = J1(async (p) => {
      const y = [...pr.branches].some((g) => g == null ? void 0 : g.contains(p.target));
      !n.present || !c.value || y || (r("pointerDownOutside", p), r("interactOutside", p), await rt(), p.defaultPrevented || r("dismiss"));
    }, i, () => n.present), f = Q1((p) => {
      const y = [...pr.branches].some((g) => g == null ? void 0 : g.contains(p.target));
      !n.present || y || (r("focusOutside", p), r("interactOutside", p), p.defaultPrevented || r("dismiss"));
    }, i);
    return x1("Escape", (p) => {
      !n.present || !(l.value === o.value.size - 1) || (r("escapeKeyDown", p), p.defaultPrevented || r("dismiss"));
    }, { target: () => {
      var p;
      return ((p = a.value) == null ? void 0 : p.defaultView) ?? globalThis.window;
    } }), Ae([
      i,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([p, y, g], b, P) => {
      if (!(!p || !g) && y) {
        const I = p.ownerDocument;
        Gp(I, p), pr.layersWithOutsidePointerEventsDisabled.add(p), P(() => {
          pr.layersWithOutsidePointerEventsDisabled.delete(p), Hp(I, p);
        });
      }
    }, { immediate: !0 }), Ae([i, () => n.present], ([p, y], g, b) => {
      !p || !y || (o.value.add(p), b(() => {
        o.value.delete(p);
      }));
    }, { immediate: !0 }), Zt((p) => {
      p(() => {
        i.value && (o.value.delete(i.value), pr.layersWithOutsidePointerEventsDisabled.delete(i.value));
      });
    }), (p, y) => (v(), ye(h(vt), {
      ref: h(s),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Ct({ pointerEvents: u.value ? c.value ? "auto" : "none" : void 0 }),
      onFocusCapture: h(f).onFocusCapture,
      onBlurCapture: h(f).onBlurCapture,
      onPointerdownCapture: h(d).onPointerDownCapture
    }, {
      default: re(() => [Oe(p.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onFocusCapture",
      "onBlurCapture",
      "onPointerdownCapture"
    ]));
  }
}), ao = e0;
const t0 = /* @__PURE__ */ p1(() => /* @__PURE__ */ F([]));
function n0() {
  const e = t0();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = zc(e.value, t), e.value.unshift(t);
    },
    remove(t) {
      var n;
      e.value = zc(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function zc(e, t) {
  const n = [...e], r = n.indexOf(t);
  return r !== -1 && n.splice(r, 1), n;
}
const Ho = "focusScope.autoFocusOnMount", jo = "focusScope.autoFocusOnUnmount", Kc = {
  bubbles: !1,
  cancelable: !0
};
function r0(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function s0(e, { select: t = !1 } = {}) {
  const n = kt();
  for (const r of e)
    if (Wn(r, { select: t }), kt() !== n) return !0;
}
function i0(e) {
  const t = Zp(e), n = Wc(t, e), r = Wc(t.reverse(), e);
  return [n, r];
}
function Zp(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (r) => {
    const s = r.tagName === "INPUT" && r.type === "hidden";
    return r.disabled || r.hidden || s ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t.sort((r, s) => r.tabIndex === s.tabIndex ? 0 : r.tabIndex === 0 ? 1 : s.tabIndex === 0 ? -1 : r.tabIndex - s.tabIndex);
}
function Wc(e, t) {
  for (const n of e) if (!a0(n, { upTo: t })) return n;
}
function a0(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function o0(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function Wn(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = kt();
    e.focus({ preventScroll: !0 }), e !== n && o0(e) && t && e.select();
  }
}
var l0 = /* @__PURE__ */ $e({
  __name: "FocusScope",
  props: {
    loop: {
      type: Boolean,
      required: !1,
      default: !1
    },
    trapped: {
      type: Boolean,
      required: !1,
      default: !1
    },
    present: {
      type: Boolean,
      required: !1,
      default: !0
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  emits: ["mountAutoFocus", "unmountAutoFocus"],
  setup(e, { emit: t }) {
    const n = e, r = t, { currentRef: s, currentElement: i } = tt(), a = /* @__PURE__ */ F(null), o = n0(), l = /* @__PURE__ */ Yt({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    });
    Zt((d) => {
      if (!Cn) return;
      const f = i.value;
      if (!n.trapped) return;
      const p = (f == null ? void 0 : f.ownerDocument) ?? document, y = f ? f.getRootNode() : p;
      function g(T) {
        if (l.paused || !f) return;
        const U = T.target;
        f.contains(U) ? a.value = U : Wn(a.value, { select: !0 });
      }
      function b(T) {
        if (l.paused || !f) return;
        const U = T.relatedTarget;
        U !== null && (f.contains(U) || Wn(a.value, { select: !0 }));
      }
      function P(T) {
        const U = a.value;
        if (U === null || !T.some((z) => z.removedNodes.length > 0)) return;
        const O = kt();
        if (O && f.contains(O)) return;
        f.contains(U) || Wn(f);
      }
      function I(T) {
        if (l.paused || !f) return;
        const U = T.composedPath()[0];
        r0(f, U) || Wn(a.value, { select: !0 });
      }
      y.addEventListener("focusin", g), y.addEventListener("focusout", b), y !== p && p.addEventListener("focusin", I);
      const R = new MutationObserver(P);
      f && R.observe(f, {
        childList: !0,
        subtree: !0
      }), d(() => {
        y.removeEventListener("focusin", g), y.removeEventListener("focusout", b), y !== p && p.removeEventListener("focusin", I), R.disconnect();
      });
    });
    function u(d, f) {
      const p = new CustomEvent(Ho, Kc), y = (g) => r("mountAutoFocus", g);
      d.addEventListener(Ho, y), d.dispatchEvent(p), d.removeEventListener(Ho, y), p.defaultPrevented || (s0(Zp(d), { select: !0 }), kt() === f && Wn(d));
    }
    Zt(async (d) => {
      const f = i.value;
      if (await rt(), !f) return;
      n.present !== !1 && o.add(l);
      const p = kt();
      !f.contains(p) && n.present !== !1 && u(f, p), d(() => {
        const g = new CustomEvent(jo, Kc), b = (P) => {
          r("unmountAutoFocus", P);
        };
        f.addEventListener(jo, b), f.dispatchEvent(g), f.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          g.defaultPrevented || Wn(p ?? document.body, { select: !0 }), f.removeEventListener(jo, b), o.remove(l), f.removeAttribute("data-focus-scope-unmounting");
        }, 0);
      });
    }), Ae(() => n.present, async (d, f) => {
      if (!Cn) return;
      if (d === !1 && f === !0) {
        o.remove(l);
        return;
      }
      if (d !== !0 || f !== !1) return;
      o.add(l), await rt();
      const p = i.value;
      if (!p) return;
      const y = kt();
      p.contains(y) || u(p, y);
    });
    function c(d) {
      if (!n.loop && !n.trapped || l.paused) return;
      const f = d.key === "Tab" && !d.altKey && !d.ctrlKey && !d.metaKey, p = kt();
      if (f && p) {
        const y = d.currentTarget, [g, b] = i0(y);
        g && b ? !d.shiftKey && p === b ? (d.preventDefault(), n.loop && Wn(g, { select: !0 })) : d.shiftKey && p === g && (d.preventDefault(), n.loop && Wn(b, { select: !0 })) : p === y && d.preventDefault();
      }
    }
    return (d, f) => (v(), ye(h(vt), {
      ref_key: "currentRef",
      ref: s,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: c
    }, {
      default: re(() => [Oe(d.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), pu = l0;
const u0 = "menu.itemSelect", xl = ["Enter", " "], c0 = [
  "ArrowDown",
  "PageUp",
  "Home"
], Jp = [
  "ArrowUp",
  "PageDown",
  "End"
], d0 = [...c0, ...Jp];
[...xl], [...xl];
function f0(e) {
  return e ? "open" : "closed";
}
function ya(e) {
  return e === "indeterminate";
}
function Qp(e) {
  return ya(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function p0(e) {
  const { onEntryFocus: t, onEntryFocusOnce: n, ...r } = e;
  return r;
}
function Cl(e) {
  const t = kt();
  for (const n of e)
    if (n === t || (n.focus(), kt() !== t)) return;
}
function m0(e, t) {
  const { x: n, y: r } = e;
  let s = !1;
  for (let i = 0, a = t.length - 1; i < t.length; a = i++) {
    const o = t[i].x, l = t[i].y, u = t[a].x, c = t[a].y;
    l > r != c > r && n < (u - o) * (r - l) / (c - l) + o && (s = !s);
  }
  return s;
}
function h0(e, t) {
  if (!t) return !1;
  const n = {
    x: e.clientX,
    y: e.clientY
  };
  return m0(n, t);
}
function ba(e) {
  return e.pointerType === "mouse";
}
var v0 = /* @__PURE__ */ $e({
  __name: "Teleport",
  props: {
    to: {
      type: null,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    defer: {
      type: Boolean,
      required: !1
    },
    forceMount: {
      type: Boolean,
      required: !1
    }
  },
  setup(e) {
    const t = e, n = Ci({}), r = x(() => {
      var i;
      return t.to ?? ((i = n.teleportTo) == null ? void 0 : i.value) ?? "body";
    }), s = /* @__PURE__ */ Vp();
    return (i, a) => h(s) || e.forceMount ? (v(), ye(Si, {
      key: 0,
      to: r.value,
      disabled: e.disabled,
      defer: e.defer
    }, [Oe(i.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : fe("v-if", !0);
  }
}), oo = v0;
const Xc = "data-reka-collection-item";
function Mr(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, r = `${t}CollectionProvider`;
  let s;
  n ? (s = {
    collectionRef: /* @__PURE__ */ F(),
    itemMap: /* @__PURE__ */ F(/* @__PURE__ */ new Map())
  }, _s(r, s)) : s = Wt(r);
  const i = (d, f = !1) => {
    if (!s.collectionRef.value) return;
    const p = s.itemMap.value.get(d);
    return p && (f || p.ref.dataset.disabled !== "") ? p : void 0;
  }, a = (d = !1) => {
    const f = s.collectionRef.value;
    if (!f) return [];
    const p = Array.from(f.querySelectorAll(`[${Xc}]`)), y = new Map(p.map((P, I) => [P, I])), b = Array.from(s.itemMap.value.values()).sort((P, I) => (y.get(P.ref) ?? -1) - (y.get(I.ref) ?? -1));
    return d ? b : b.filter((P) => P.ref.dataset.disabled !== "");
  }, o = /* @__PURE__ */ $e({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(d, { slots: f, attrs: p }) {
      const { primitiveElement: y, currentElement: g } = jc();
      return Ae(g, () => {
        s.collectionRef.value = g.value;
      }), () => cn(Pl, {
        ref: y,
        ...p
      }, f);
    }
  }), l = /* @__PURE__ */ $e({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(d, { slots: f, attrs: p }) {
      const { primitiveElement: y, currentElement: g } = jc();
      return Zt((b) => {
        if (g.value) {
          const P = za(g.value);
          s.itemMap.value.set(P, {
            ref: g.value,
            value: d.value
          }), b(() => s.itemMap.value.delete(P));
        }
      }), () => cn(Pl, {
        ...p,
        [Xc]: "",
        ref: y
      }, f);
    }
  }), u = x(() => Array.from(s.itemMap.value.values())), c = x(() => s.itemMap.value.size);
  return {
    getItems: a,
    getItem: i,
    reactiveItems: u,
    itemMapSize: c,
    CollectionSlot: o,
    CollectionItem: l
  };
}
var g0 = /* @__PURE__ */ $e({
  __name: "VisuallyHidden",
  props: {
    feature: {
      type: String,
      required: !1,
      default: "focusable"
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1,
      default: "span"
    }
  },
  setup(e) {
    return (t, n) => (v(), ye(h(vt), {
      as: e.as,
      "as-child": e.asChild,
      "aria-hidden": e.feature === "fully-hidden" ? "true" : void 0,
      "data-hidden": e.feature === "fully-hidden" ? "" : void 0,
      tabindex: e.feature === "fully-hidden" ? "-1" : void 0,
      style: {
        position: "absolute",
        border: 0,
        width: "1px",
        height: "1px",
        padding: 0,
        margin: "-1px",
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        clipPath: "inset(50%)",
        whiteSpace: "nowrap",
        wordWrap: "normal",
        top: "-1px",
        left: "-1px"
      }
    }, {
      default: re(() => [Oe(t.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "aria-hidden",
      "data-hidden",
      "tabindex"
    ]));
  }
}), em = g0;
const y0 = "rovingFocusGroup.onEntryFocus", b0 = {
  bubbles: !1,
  cancelable: !0
};
function _0(e, t = !1) {
  const n = kt();
  for (const r of e)
    if (r === n || (r.focus({ preventScroll: t }), kt() !== n)) return;
}
const [tm, I0] = /* @__PURE__ */ qt("PopperRoot");
var w0 = /* @__PURE__ */ $e({
  inheritAttrs: !1,
  __name: "PopperRoot",
  setup(e) {
    const t = /* @__PURE__ */ F();
    return I0({
      anchor: t,
      onAnchorChange: (n) => t.value = n
    }), (n, r) => Oe(n.$slots, "default");
  }
}), lo = w0, S0 = /* @__PURE__ */ $e({
  __name: "PopperAnchor",
  props: {
    reference: {
      type: null,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  setup(e) {
    const t = e, { forwardRef: n, currentElement: r } = tt(), s = tm();
    return Bf(() => {
      s.onAnchorChange(t.reference ?? r.value);
    }), (i, a) => (v(), ye(h(vt), {
      ref: h(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: re(() => [Oe(i.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), uo = S0;
function P0(e) {
  return e !== null;
}
function x0(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var P, I, R;
      const { placement: n, rects: r, middlewareData: s } = t, a = ((P = s.arrow) == null ? void 0 : P.centerOffset) !== 0, o = a ? 0 : e.arrowWidth, l = a ? 0 : e.arrowHeight, [u, c] = kl(n), d = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[c], f = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[c], p = (((I = s.arrow) == null ? void 0 : I.x) ?? 0) + o / 2, y = (((R = s.arrow) == null ? void 0 : R.y) ?? 0) + l / 2;
      let g = "", b = "";
      return u === "bottom" ? (g = a ? d : `${p}px`, b = `${-l}px`) : u === "top" ? (g = a ? d : `${p}px`, b = `${r.floating.height + l}px`) : u === "right" ? (g = `${-l}px`, b = a ? f : `${y}px`) : u === "left" && (g = `${r.floating.width + l}px`, b = a ? f : `${y}px`), { data: {
        x: g,
        y: b
      } };
    }
  };
}
function kl(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const C0 = ["top", "right", "bottom", "left"], Ar = Math.min, tr = Math.max, _a = Math.round, Gi = Math.floor, nr = (e) => ({
  x: e,
  y: e
}), k0 = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function nm(e, t, n) {
  return tr(e, Ar(t, n));
}
function rr(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Rr(e) {
  return e.split("-")[0];
}
function Fs(e) {
  return e.split("-")[1];
}
function mu(e) {
  return e === "x" ? "y" : "x";
}
function hu(e) {
  return e === "y" ? "height" : "width";
}
function Dn(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function vu(e) {
  return mu(Dn(e));
}
function A0(e, t, n) {
  n === void 0 && (n = !1);
  const r = Fs(e), s = vu(e), i = hu(s);
  let a = s === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (a = Ia(a)), [a, Ia(a)];
}
function R0(e) {
  const t = Ia(e);
  return [Al(e), t, Al(t)];
}
function Al(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const Yc = ["left", "right"], Zc = ["right", "left"], T0 = ["top", "bottom"], E0 = ["bottom", "top"];
function M0(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? Zc : Yc : t ? Yc : Zc;
    case "left":
    case "right":
      return t ? T0 : E0;
    default:
      return [];
  }
}
function O0(e, t, n, r) {
  const s = Fs(e);
  let i = M0(Rr(e), n === "start", r);
  return s && (i = i.map((a) => a + "-" + s), t && (i = i.concat(i.map(Al)))), i;
}
function Ia(e) {
  const t = Rr(e);
  return k0[t] + e.slice(t.length);
}
function $0(e) {
  var t, n, r, s;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (r = e.bottom) != null ? r : 0,
    left: (s = e.left) != null ? s : 0
  };
}
function rm(e) {
  return typeof e != "number" ? $0(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function wa(e) {
  const {
    x: t,
    y: n,
    width: r,
    height: s
  } = e;
  return {
    width: r,
    height: s,
    top: n,
    left: t,
    right: t + r,
    bottom: n + s,
    x: t,
    y: n
  };
}
function Jc(e, t, n) {
  let {
    reference: r,
    floating: s
  } = e;
  const i = Dn(t), a = vu(t), o = hu(a), l = Rr(t), u = i === "y", c = r.x + r.width / 2 - s.width / 2, d = r.y + r.height / 2 - s.height / 2, f = r[o] / 2 - s[o] / 2;
  let p;
  switch (l) {
    case "top":
      p = {
        x: c,
        y: r.y - s.height
      };
      break;
    case "bottom":
      p = {
        x: c,
        y: r.y + r.height
      };
      break;
    case "right":
      p = {
        x: r.x + r.width,
        y: d
      };
      break;
    case "left":
      p = {
        x: r.x - s.width,
        y: d
      };
      break;
    default:
      p = {
        x: r.x,
        y: r.y
      };
  }
  const y = Fs(t);
  return y && (p[a] += f * (y === "end" ? 1 : -1) * (n && u ? -1 : 1)), p;
}
async function D0(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: r,
    y: s,
    platform: i,
    rects: a,
    elements: o,
    strategy: l
  } = e, {
    boundary: u = "clippingAncestors",
    rootBoundary: c = "viewport",
    elementContext: d = "floating",
    altBoundary: f = !1,
    padding: p = 0
  } = rr(t, e), y = rm(p), b = o[f ? d === "floating" ? "reference" : "floating" : d], P = wa(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(b))) == null || n ? b : b.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
    boundary: u,
    rootBoundary: c,
    strategy: l
  })), I = d === "floating" ? {
    x: r,
    y: s,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, R = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), T = await (i.isElement == null ? void 0 : i.isElement(R)) && await (i.getScale == null ? void 0 : i.getScale(R)) || {
    x: 1,
    y: 1
  }, U = wa(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: o,
    rect: I,
    offsetParent: R,
    strategy: l
  }) : I);
  return {
    top: (P.top - U.top + y.top) / T.y,
    bottom: (U.bottom - P.bottom + y.bottom) / T.y,
    left: (P.left - U.left + y.left) / T.x,
    right: (U.right - P.right + y.right) / T.x
  };
}
const q0 = 50, B0 = async (e, t, n) => {
  const {
    placement: r = "bottom",
    strategy: s = "absolute",
    middleware: i = [],
    platform: a
  } = n, o = a.detectOverflow ? a : {
    ...a,
    detectOverflow: D0
  }, l = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let u = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: s
  }), {
    x: c,
    y: d
  } = Jc(u, r, l), f = r, p = 0;
  const y = {};
  for (let g = 0; g < i.length; g++) {
    const b = i[g];
    if (!b)
      continue;
    const {
      name: P,
      fn: I
    } = b, {
      x: R,
      y: T,
      data: U,
      reset: J
    } = await I({
      x: c,
      y: d,
      initialPlacement: r,
      placement: f,
      strategy: s,
      middlewareData: y,
      rects: u,
      platform: o,
      elements: {
        reference: e,
        floating: t
      }
    });
    c = R ?? c, d = T ?? d, y[P] = {
      ...y[P],
      ...U
    }, J && p < q0 && (p++, typeof J == "object" && (J.placement && (f = J.placement), J.rects && (u = J.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: s
    }) : J.rects), {
      x: c,
      y: d
    } = Jc(u, f, l)), g = -1);
  }
  return {
    x: c,
    y: d,
    placement: f,
    strategy: s,
    middlewareData: y
  };
}, N0 = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: n,
      y: r,
      placement: s,
      rects: i,
      platform: a,
      elements: o,
      middlewareData: l
    } = t, {
      element: u,
      padding: c = 0
    } = rr(e, t) || {};
    if (u == null)
      return {};
    const d = rm(c), f = {
      x: n,
      y: r
    }, p = vu(s), y = hu(p), g = await a.getDimensions(u), b = p === "y", P = b ? "top" : "left", I = b ? "bottom" : "right", R = b ? "clientHeight" : "clientWidth", T = i.reference[y] + i.reference[p] - f[p] - i.floating[y], U = f[p] - i.reference[p], J = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u));
    let O = J ? J[R] : 0;
    (!O || !await (a.isElement == null ? void 0 : a.isElement(J))) && (O = o.floating[R] || i.floating[y]);
    const M = T / 2 - U / 2, z = O / 2 - g[y] / 2 - 1, q = Ar(d[P], z), K = Ar(d[I], z), Y = O - g[y] - K, ie = O / 2 - g[y] / 2 + M, ae = nm(q, ie, Y), k = !l.arrow && Fs(s) != null && ie !== ae && i.reference[y] / 2 - (ie < q ? q : K) - g[y] / 2 < 0, D = k ? ie < q ? ie - q : ie - Y : 0;
    return {
      [p]: f[p] + D,
      data: {
        [p]: ae,
        centerOffset: ie - ae - D,
        ...k && {
          alignmentOffset: D
        }
      },
      reset: k
    };
  }
}), F0 = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, r;
      const {
        placement: s,
        middlewareData: i,
        rects: a,
        initialPlacement: o,
        platform: l,
        elements: u
      } = t, {
        mainAxis: c = !0,
        crossAxis: d = !0,
        fallbackPlacements: f,
        fallbackStrategy: p = "bestFit",
        fallbackAxisSideDirection: y = "none",
        flipAlignment: g = !0,
        ...b
      } = rr(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const P = Rr(s), I = Dn(o), R = Rr(o) === o, T = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), U = f || (R || !g ? [Ia(o)] : R0(o)), J = y !== "none";
      !f && J && U.push(...O0(o, g, y, T));
      const O = [o, ...U], M = await l.detectOverflow(t, b), z = [];
      let q = ((r = i.flip) == null ? void 0 : r.overflows) || [];
      if (c && z.push(M[P]), d) {
        const ae = A0(s, a, T);
        z.push(M[ae[0]], M[ae[1]]);
      }
      if (q = [...q, {
        placement: s,
        overflows: z
      }], !z.every((ae) => ae <= 0)) {
        var K, Y;
        const ae = (((K = i.flip) == null ? void 0 : K.index) || 0) + 1, k = O[ae];
        if (k && (!(d === "alignment" ? I !== Dn(k) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        q.every((X) => Dn(X.placement) === I ? X.overflows[0] > 0 : !0)))
          return {
            data: {
              index: ae,
              overflows: q
            },
            reset: {
              placement: k
            }
          };
        let D = (Y = q.filter((E) => E.overflows[0] <= 0).sort((E, X) => E.overflows[1] - X.overflows[1])[0]) == null ? void 0 : Y.placement;
        if (!D)
          switch (p) {
            case "bestFit": {
              var ie;
              const E = (ie = q.filter((X) => {
                if (J) {
                  const _e = Dn(X.placement);
                  return _e === I || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  _e === "y";
                }
                return !0;
              }).map((X) => [X.placement, X.overflows.filter((_e) => _e > 0).reduce((_e, de) => _e + de, 0)]).sort((X, _e) => X[1] - _e[1])[0]) == null ? void 0 : ie[0];
              E && (D = E);
              break;
            }
            case "initialPlacement":
              D = o;
              break;
          }
        if (s !== D)
          return {
            reset: {
              placement: D
            }
          };
      }
      return {};
    }
  };
};
function Qc(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function ed(e) {
  return C0.some((t) => e[t] >= 0);
}
const L0 = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: r
      } = t, {
        strategy: s = "referenceHidden",
        ...i
      } = rr(e, t);
      switch (s) {
        case "referenceHidden": {
          const a = await r.detectOverflow(t, {
            ...i,
            elementContext: "reference"
          }), o = Qc(a, n.reference);
          return {
            data: {
              referenceHiddenOffsets: o,
              referenceHidden: ed(o)
            }
          };
        }
        case "escaped": {
          const a = await r.detectOverflow(t, {
            ...i,
            altBoundary: !0
          }), o = Qc(a, n.floating);
          return {
            data: {
              escapedOffsets: o,
              escaped: ed(o)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, sm = /* @__PURE__ */ new Set(["left", "top"]);
async function V0(e, t) {
  const {
    placement: n,
    platform: r,
    elements: s
  } = e, i = await (r.isRTL == null ? void 0 : r.isRTL(s.floating)), a = Rr(n), o = Fs(n), l = Dn(n) === "y", u = sm.has(a) ? -1 : 1, c = i && l ? -1 : 1, d = rr(t, e);
  let {
    mainAxis: f,
    crossAxis: p,
    alignmentAxis: y
  } = typeof d == "number" ? {
    mainAxis: d,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: d.mainAxis || 0,
    crossAxis: d.crossAxis || 0,
    alignmentAxis: d.alignmentAxis
  };
  return o && typeof y == "number" && (p = o === "end" ? y * -1 : y), l ? {
    x: p * c,
    y: f * u
  } : {
    x: f * u,
    y: p * c
  };
}
const U0 = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, r;
      const {
        x: s,
        y: i,
        placement: a,
        middlewareData: o
      } = t, l = await V0(t, e);
      return a === ((n = o.offset) == null ? void 0 : n.placement) && (r = o.arrow) != null && r.alignmentOffset ? {} : {
        x: s + l.x,
        y: i + l.y,
        data: {
          ...l,
          placement: a
        }
      };
    }
  };
}, G0 = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: r,
        placement: s,
        platform: i
      } = t, {
        mainAxis: a = !0,
        crossAxis: o = !1,
        limiter: l = {
          fn: (I) => {
            let {
              x: R,
              y: T
            } = I;
            return {
              x: R,
              y: T
            };
          }
        },
        ...u
      } = rr(e, t), c = {
        x: n,
        y: r
      }, d = await i.detectOverflow(t, u), f = Dn(s), p = mu(f);
      let y = c[p], g = c[f];
      const b = (I, R) => nm(R + d[I === "y" ? "top" : "left"], R, R - d[I === "y" ? "bottom" : "right"]);
      a && (y = b(p, y)), o && (g = b(f, g));
      const P = l.fn({
        ...t,
        [p]: y,
        [f]: g
      });
      return {
        ...P,
        data: {
          x: P.x - n,
          y: P.y - r,
          enabled: {
            [p]: a,
            [f]: o
          }
        }
      };
    }
  };
}, H0 = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      var n, r;
      const {
        x: s,
        y: i,
        placement: a,
        rects: o,
        middlewareData: l
      } = t, {
        offset: u = 0,
        mainAxis: c = !0,
        crossAxis: d = !0
      } = rr(e, t), f = {
        x: s,
        y: i
      }, p = Dn(a), y = mu(p);
      let g = f[y], b = f[p];
      const P = rr(u, t), I = typeof P == "number" ? {
        mainAxis: P,
        crossAxis: 0
      } : {
        mainAxis: (n = P.mainAxis) != null ? n : 0,
        crossAxis: (r = P.crossAxis) != null ? r : 0
      };
      if (c) {
        const U = y === "y" ? "height" : "width", J = o.reference[y] - o.floating[U] + I.mainAxis, O = o.reference[y] + o.reference[U] - I.mainAxis;
        g < J ? g = J : g > O && (g = O);
      }
      if (d) {
        var R, T;
        const U = y === "y" ? "width" : "height", J = sm.has(Rr(a)), O = o.reference[p] - o.floating[U] + (J && ((R = l.offset) == null ? void 0 : R[p]) || 0) + (J ? 0 : I.crossAxis), M = o.reference[p] + o.reference[U] + (J ? 0 : ((T = l.offset) == null ? void 0 : T[p]) || 0) - (J ? I.crossAxis : 0);
        b < O ? b = O : b > M && (b = M);
      }
      return {
        [y]: g,
        [p]: b
      };
    }
  };
}, j0 = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: r,
        platform: s,
        elements: i
      } = t, {
        apply: a = () => {
        },
        ...o
      } = rr(e, t), l = await s.detectOverflow(t, o), u = Rr(n), c = Fs(n), d = Dn(n) === "y", {
        width: f,
        height: p
      } = r.floating;
      let y, g;
      u === "top" || u === "bottom" ? (y = u, g = c === (await (s.isRTL == null ? void 0 : s.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (g = u, y = c === "end" ? "top" : "bottom");
      const b = p - l.top - l.bottom, P = f - l.left - l.right, I = Ar(p - l[y], b), R = Ar(f - l[g], P), T = t.middlewareData.shift, U = !T;
      let J = I, O = R;
      T != null && T.enabled.x && (O = P), T != null && T.enabled.y && (J = b), U && !c && (d ? O = f - 2 * tr(l.left, l.right) : J = p - 2 * tr(l.top, l.bottom)), await a({
        ...t,
        availableWidth: O,
        availableHeight: J
      });
      const M = await s.getDimensions(i.floating);
      return f !== M.width || p !== M.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function co() {
  return typeof window < "u";
}
function as(e) {
  return gu(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Xt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function or(e) {
  var t;
  return (t = (gu(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function gu(e) {
  return co() ? e instanceof Node || e instanceof Xt(e).Node : !1;
}
function Gn(e) {
  return co() ? e instanceof Element || e instanceof Xt(e).Element : !1;
}
function Or(e) {
  return co() ? e instanceof HTMLElement || e instanceof Xt(e).HTMLElement : !1;
}
function td(e) {
  return !co() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Xt(e).ShadowRoot;
}
function fo(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: r,
    display: s
  } = Hn(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && s !== "inline" && s !== "contents";
}
function z0(e) {
  return /^(table|td|th)$/.test(as(e));
}
function po(e) {
  try {
    if (e.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
const K0 = /transform|translate|scale|rotate|perspective|filter/, W0 = /paint|layout|strict|content/, Nr = (e) => !!e && e !== "none";
let zo;
function yu(e) {
  const t = Gn(e) ? Hn(e) : e;
  return Nr(t.transform) || Nr(t.translate) || Nr(t.scale) || Nr(t.rotate) || Nr(t.perspective) || !bu() && (Nr(t.backdropFilter) || Nr(t.filter)) || K0.test(t.willChange || "") || W0.test(t.contain || "");
}
function X0(e) {
  let t = rs(e);
  for (; Or(t) && !gi(t); ) {
    if (yu(t))
      return t;
    if (po(t))
      return null;
    t = rs(t);
  }
  return null;
}
function bu() {
  return zo == null && (zo = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), zo;
}
function gi(e) {
  return /^(html|body|#document)$/.test(as(e));
}
function Hn(e) {
  return Xt(e).getComputedStyle(e);
}
function mo(e) {
  return Gn(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function rs(e) {
  if (as(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    td(e) && e.host || // Fallback.
    or(e)
  );
  return td(t) ? t.host : t;
}
function im(e) {
  const t = rs(e);
  return gi(t) ? (e.ownerDocument || e).body : Or(t) && fo(t) ? t : im(t);
}
function yi(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const s = im(e), i = s === ((r = e.ownerDocument) == null ? void 0 : r.body), a = Xt(s);
  if (i) {
    const o = Rl(a);
    return t.concat(a, a.visualViewport || [], fo(s) ? s : [], o && n ? yi(o) : []);
  } else
    return t.concat(s, yi(s, [], n));
}
function Rl(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function am(e) {
  const t = Hn(e);
  let n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0;
  const s = Or(e), i = s ? e.offsetWidth : n, a = s ? e.offsetHeight : r, o = _a(n) !== i || _a(r) !== a;
  return o && (n = i, r = a), {
    width: n,
    height: r,
    $: o
  };
}
function _u(e) {
  return Gn(e) ? e : e.contextElement;
}
function ws(e) {
  const t = _u(e);
  if (!Or(t))
    return nr(1);
  const n = t.getBoundingClientRect(), {
    width: r,
    height: s,
    $: i
  } = am(t);
  let a = (i ? _a(n.width) : n.width) / r, o = (i ? _a(n.height) : n.height) / s;
  return (!a || !Number.isFinite(a)) && (a = 1), (!o || !Number.isFinite(o)) && (o = 1), {
    x: a,
    y: o
  };
}
const Y0 = /* @__PURE__ */ nr(0);
function om(e) {
  const t = Xt(e);
  return !bu() || !t.visualViewport ? Y0 : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Z0(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Xt(e);
}
function ss(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const s = e.getBoundingClientRect(), i = _u(e);
  let a = nr(1);
  t && (r ? Gn(r) && (a = ws(r)) : a = ws(e));
  const o = Z0(i, n, r) ? om(i) : nr(0);
  let l = (s.left + o.x) / a.x, u = (s.top + o.y) / a.y, c = s.width / a.x, d = s.height / a.y;
  if (i && r) {
    const f = Xt(i), p = Gn(r) ? Xt(r) : r;
    let y = f, g = Rl(y);
    for (; g && p !== y; ) {
      const b = ws(g), P = g.getBoundingClientRect(), I = Hn(g), R = P.left + (g.clientLeft + parseFloat(I.paddingLeft)) * b.x, T = P.top + (g.clientTop + parseFloat(I.paddingTop)) * b.y;
      l *= b.x, u *= b.y, c *= b.x, d *= b.y, l += R, u += T, y = Xt(g), g = Rl(y);
    }
  }
  return wa({
    width: c,
    height: d,
    x: l,
    y: u
  });
}
function ho(e, t) {
  const n = mo(e).scrollLeft;
  return t ? t.left + n : ss(or(e)).left + n;
}
function lm(e, t) {
  const n = e.getBoundingClientRect(), r = n.left + t.scrollLeft - ho(e, n), s = n.top + t.scrollTop;
  return {
    x: r,
    y: s
  };
}
function J0(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: r,
    strategy: s
  } = e;
  const i = s === "fixed", a = or(r), o = t ? po(t.floating) : !1;
  if (r === a || o && i)
    return n;
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = nr(1);
  const c = nr(0), d = Or(r);
  if ((d || !i) && ((as(r) !== "body" || fo(a)) && (l = mo(r)), d)) {
    const p = ss(r);
    u = ws(r), c.x = p.x + r.clientLeft, c.y = p.y + r.clientTop;
  }
  const f = a && !d && !i ? lm(a, l) : nr(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - l.scrollLeft * u.x + c.x + f.x,
    y: n.y * u.y - l.scrollTop * u.y + c.y + f.y
  };
}
function Q0(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function eb(e) {
  const t = mo(e), n = e.ownerDocument.body, r = tr(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), s = tr(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + ho(e);
  const a = -t.scrollTop;
  return Hn(n).direction === "rtl" && (i += tr(e.clientWidth, n.clientWidth) - r), {
    width: r,
    height: s,
    x: i,
    y: a
  };
}
const tb = 25;
function nb(e, t, n) {
  n === void 0 && (n = "viewport");
  const r = n === "layoutViewport", s = Xt(e), i = or(e), a = s.visualViewport;
  let o = i.clientWidth, l = i.clientHeight, u = 0, c = 0;
  if (a) {
    const f = !bu() || t === "fixed";
    r ? f || (u = -a.offsetLeft, c = -a.offsetTop) : (o = a.width, l = a.height, f && (u = a.offsetLeft, c = a.offsetTop));
  }
  if (ho(i) <= 0) {
    const f = i.ownerDocument, p = f.body, y = getComputedStyle(p), g = f.compatMode === "CSS1Compat" && parseFloat(y.marginLeft) + parseFloat(y.marginRight) || 0, b = Math.abs(i.clientWidth - p.clientWidth - g), P = getComputedStyle(i).scrollbarGutter === "stable both-edges" ? b / 2 : b;
    P <= tb && (o -= P);
  }
  return {
    width: o,
    height: l,
    x: u,
    y: c
  };
}
function rb(e, t) {
  const n = ss(e, !0, t === "fixed"), r = n.top + e.clientTop, s = n.left + e.clientLeft, i = ws(e), a = e.clientWidth * i.x, o = e.clientHeight * i.y, l = s * i.x, u = r * i.y;
  return {
    width: a,
    height: o,
    x: l,
    y: u
  };
}
function nd(e, t, n) {
  let r;
  if (t === "viewport" || t === "layoutViewport")
    r = nb(e, n, t);
  else if (t === "document")
    r = eb(or(e));
  else if (Gn(t))
    r = rb(t, n);
  else {
    const s = om(e);
    r = {
      x: t.x - s.x,
      y: t.y - s.y,
      width: t.width,
      height: t.height
    };
  }
  return wa(r);
}
function sb(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let r = yi(e, [], !1).filter((o) => Gn(o) && as(o) !== "body"), s = null;
  const i = Hn(e).position === "fixed";
  let a = i ? rs(e) : e;
  for (; Gn(a) && !gi(a); ) {
    const o = Hn(a), l = yu(a), u = s ? s.position : i ? "fixed" : "";
    !l && (u === "fixed" || u === "absolute" && o.position === "static") ? r = r.filter((d) => d !== a) : s = o, a = rs(a);
  }
  return t.set(e, r), r;
}
function ib(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: r,
    strategy: s
  } = e;
  const a = [...n === "clippingAncestors" ? po(t) ? [] : sb(t, this._c) : [].concat(n), r], o = nd(t, a[0], s);
  let l = o.top, u = o.right, c = o.bottom, d = o.left;
  for (let f = 1; f < a.length; f++) {
    const p = nd(t, a[f], s);
    l = tr(p.top, l), u = Ar(p.right, u), c = Ar(p.bottom, c), d = tr(p.left, d);
  }
  return {
    width: u - d,
    height: c - l,
    x: d,
    y: l
  };
}
function ab(e) {
  const {
    width: t,
    height: n
  } = am(e);
  return {
    width: t,
    height: n
  };
}
function ob(e, t, n) {
  const r = Or(t), s = or(t), i = n === "fixed", a = ss(e, !0, i, t);
  let o = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const l = nr(0);
  if ((r || !i) && ((as(t) !== "body" || fo(s)) && (o = mo(t)), r)) {
    const f = ss(t, !0, i, t);
    l.x = f.x + t.clientLeft, l.y = f.y + t.clientTop;
  }
  !r && s && (l.x = ho(s));
  const u = s && !r && !i ? lm(s, o) : nr(0), c = a.left + o.scrollLeft - l.x - u.x, d = a.top + o.scrollTop - l.y - u.y;
  return {
    x: c,
    y: d,
    width: a.width,
    height: a.height
  };
}
function Ko(e) {
  return Hn(e).position === "static";
}
function rd(e, t) {
  if (!Or(e) || Hn(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return or(e) === n && (n = n.ownerDocument.body), n;
}
function um(e, t) {
  const n = Xt(e);
  if (po(e))
    return n;
  if (!Or(e)) {
    let s = rs(e);
    for (; s && !gi(s); ) {
      if (Gn(s) && !Ko(s))
        return s;
      s = rs(s);
    }
    return n;
  }
  let r = rd(e, t);
  for (; r && z0(r) && Ko(r); )
    r = rd(r, t);
  return r && gi(r) && Ko(r) && !yu(r) ? n : r || X0(e) || n;
}
const lb = async function(e) {
  const t = this.getOffsetParent || um, n = this.getDimensions, r = await n(e.floating);
  return {
    reference: ob(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function ub(e) {
  return Hn(e).direction === "rtl";
}
const cb = {
  convertOffsetParentRelativeRectToViewportRelativeRect: J0,
  getDocumentElement: or,
  getClippingRect: ib,
  getOffsetParent: um,
  getElementRects: lb,
  getClientRects: Q0,
  getDimensions: ab,
  getScale: ws,
  isElement: Gn,
  isRTL: ub
};
function cm(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function db(e, t, n) {
  let r = null, s;
  const i = or(e);
  function a() {
    var c;
    clearTimeout(s), (c = r) == null || c.disconnect(), r = null;
  }
  function o(c, d) {
    c === void 0 && (c = !1), d === void 0 && (d = 1), a();
    const f = e.getBoundingClientRect(), {
      left: p,
      top: y,
      width: g,
      height: b
    } = f;
    if (c || t(), !g || !b)
      return;
    const P = Gi(y), I = Gi(i.clientWidth - (p + g)), R = Gi(i.clientHeight - (y + b)), T = Gi(p), J = {
      rootMargin: -P + "px " + -I + "px " + -R + "px " + -T + "px",
      threshold: tr(0, Ar(1, d)) || 1
    };
    let O = !0;
    function M(z) {
      const q = z[0].intersectionRatio;
      if (!cm(f, e.getBoundingClientRect()))
        return o();
      if (q !== d) {
        if (!O)
          return o();
        q ? o(!1, q) : s = setTimeout(() => {
          o(!1, 1e-7);
        }, 1e3);
      }
      O = !1;
    }
    try {
      r = new IntersectionObserver(M, {
        ...J,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(M, J);
    }
    r.observe(e);
  }
  const l = Xt(e), u = () => o(n);
  return l.addEventListener("resize", u), o(!0), () => {
    l.removeEventListener("resize", u), a();
  };
}
function fb(e, t, n, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: i = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: o = typeof IntersectionObserver == "function",
    animationFrame: l = !1
  } = r, u = _u(e), c = s || i ? [...u ? yi(u) : [], ...t ? yi(t) : []] : [];
  c.forEach((P) => {
    s && P.addEventListener("scroll", n), i && P.addEventListener("resize", n);
  });
  const d = u && o ? db(u, n, i) : null;
  let f = -1, p = null;
  a && (p = new ResizeObserver((P) => {
    let [I] = P;
    I && I.target === u && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
      var R;
      (R = p) == null || R.observe(t);
    })), n();
  }), u && !l && p.observe(u), t && p.observe(t));
  let y, g = l ? ss(e) : null;
  l && b();
  function b() {
    const P = ss(e);
    g && !cm(g, P) && n(), g = P, y = requestAnimationFrame(b);
  }
  return n(), () => {
    var P;
    c.forEach((I) => {
      s && I.removeEventListener("scroll", n), i && I.removeEventListener("resize", n);
    }), d == null || d(), (P = p) == null || P.disconnect(), p = null, l && cancelAnimationFrame(y);
  };
}
const pb = U0, mb = G0, sd = F0, hb = j0, vb = L0, gb = N0, yb = H0, bb = (e, t, n) => {
  const r = /* @__PURE__ */ new Map(), s = n ?? {}, i = {
    ...cb,
    ...s.platform,
    _c: r
  };
  return B0(e, t, {
    ...s,
    platform: i
  });
};
function _b(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Tl(e) {
  if (_b(e)) {
    const t = e.$el;
    return gu(t) && as(t) === "#comment" ? null : t;
  }
  return e;
}
function Ib(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Tl(ht(e.element));
      return n == null ? {} : gb({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function dm(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function id(e, t) {
  const n = dm(e);
  return Math.round(t * n) / n;
}
function wb(e, t, n) {
  n === void 0 && (n = {});
  const r = n.whileElementsMounted, s = x(() => {
    var O;
    return (O = ht(n.open)) != null ? O : !0;
  }), i = x(() => ht(n.middleware)), a = x(() => {
    var O;
    return (O = ht(n.placement)) != null ? O : "bottom";
  }), o = x(() => {
    var O;
    return (O = ht(n.strategy)) != null ? O : "absolute";
  }), l = x(() => {
    var O;
    return (O = ht(n.transform)) != null ? O : !0;
  }), u = x(() => Tl(e.value)), c = x(() => Tl(t.value)), d = /* @__PURE__ */ F(0), f = /* @__PURE__ */ F(0), p = /* @__PURE__ */ F(o.value), y = /* @__PURE__ */ F(a.value), g = /* @__PURE__ */ Ka({}), b = /* @__PURE__ */ F(!1), P = x(() => {
    const O = {
      position: p.value,
      left: "0",
      top: "0"
    };
    if (!c.value)
      return O;
    const M = id(c.value, d.value), z = id(c.value, f.value);
    return l.value ? {
      ...O,
      transform: "translate(" + M + "px, " + z + "px)",
      ...dm(c.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: p.value,
      left: M + "px",
      top: z + "px"
    };
  });
  let I;
  function R() {
    if (u.value == null || c.value == null)
      return;
    const O = s.value;
    bb(u.value, c.value, {
      middleware: i.value,
      placement: a.value,
      strategy: o.value
    }).then((M) => {
      d.value = M.x, f.value = M.y, p.value = M.strategy, y.value = M.placement, g.value = M.middlewareData, b.value = O !== !1;
    });
  }
  function T() {
    typeof I == "function" && (I(), I = void 0);
  }
  function U() {
    if (T(), r === void 0) {
      R();
      return;
    }
    if (u.value != null && c.value != null) {
      I = r(u.value, c.value, R);
      return;
    }
  }
  function J() {
    s.value || (b.value = !1);
  }
  return Ae([i, a, o, s], R, {
    flush: "sync"
  }), Ae([u, c], U, {
    flush: "sync"
  }), Ae(s, J, {
    flush: "sync"
  }), La() && Kl(T), {
    x: /* @__PURE__ */ Vr(d),
    y: /* @__PURE__ */ Vr(f),
    strategy: /* @__PURE__ */ Vr(p),
    placement: /* @__PURE__ */ Vr(y),
    middlewareData: /* @__PURE__ */ Vr(g),
    isPositioned: /* @__PURE__ */ Vr(b),
    floatingStyles: P,
    update: R
  };
}
const Sb = ["dir"], fm = {
  side: "bottom",
  sideOffset: 0,
  sideFlip: !0,
  align: "center",
  alignOffset: 0,
  alignFlip: !0,
  arrowPadding: 0,
  hideShiftedArrow: !0,
  avoidCollisions: !0,
  collisionBoundary: () => [],
  collisionPadding: 0,
  sticky: "partial",
  hideWhenDetached: !1,
  positionStrategy: "fixed",
  updatePositionStrategy: "optimized",
  prioritizePosition: !1
}, [xR, Pb] = /* @__PURE__ */ qt("PopperContent");
var xb = /* @__PURE__ */ $e({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ Wf({
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  }, { ...fm }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, r = t, s = tm(), { forwardRef: i, currentElement: a } = tt(), o = ki(x(() => n.dir)), l = /* @__PURE__ */ F(), u = /* @__PURE__ */ F(), { width: c, height: d } = H1(u), f = x(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), p = x(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), y = x(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), g = x(() => ({
      padding: p.value,
      boundary: y.value.filter(P0),
      altBoundary: y.value.length > 0
    })), b = x(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip
    })), P = x(() => [
      pb({
        mainAxis: n.sideOffset + d.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && sd({
        ...g.value,
        ...b.value
      }),
      n.avoidCollisions && mb({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? yb() : void 0,
        ...g.value
      }),
      !n.prioritizePosition && n.avoidCollisions && sd({
        ...g.value,
        ...b.value
      }),
      hb({
        ...g.value,
        apply: ({ elements: ie, rects: ae, availableWidth: k, availableHeight: D }) => {
          const { width: E, height: X } = ae.reference, _e = ie.floating.style;
          _e.setProperty("--reka-popper-available-width", `${k}px`), _e.setProperty("--reka-popper-available-height", `${D}px`), _e.setProperty("--reka-popper-anchor-width", `${E}px`), _e.setProperty("--reka-popper-anchor-height", `${X}px`);
        }
      }),
      u.value && Ib({
        element: u.value,
        padding: n.arrowPadding
      }),
      x0({
        arrowWidth: c.value,
        arrowHeight: d.value,
        dir: o.value
      }),
      n.hideWhenDetached && vb({
        strategy: "referenceHidden",
        ...g.value
      })
    ]), I = x(() => n.reference ?? s.anchor.value), { floatingStyles: R, placement: T, isPositioned: U, middlewareData: J } = wb(I, l, {
      strategy: n.positionStrategy,
      placement: f,
      whileElementsMounted: (...ie) => fb(...ie, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: P
    }), O = x(() => kl(T.value)[0]), M = x(() => kl(T.value)[1]);
    Bf(() => {
      U.value && r("placed");
    });
    const z = x(() => {
      var ae;
      const ie = ((ae = J.value.arrow) == null ? void 0 : ae.centerOffset) !== 0;
      return n.hideShiftedArrow && ie;
    }), q = /* @__PURE__ */ F("");
    Zt(() => {
      a.value && (q.value = window.getComputedStyle(a.value).zIndex);
    });
    const K = x(() => {
      var ie;
      return ((ie = J.value.arrow) == null ? void 0 : ie.x) ?? 0;
    }), Y = x(() => {
      var ie;
      return ((ie = J.value.arrow) == null ? void 0 : ie.y) ?? 0;
    });
    return Pb({
      placedSide: O,
      onArrowChange: (ie) => u.value = ie,
      arrowX: K,
      arrowY: Y,
      shouldHideArrow: z
    }), (ie, ae) => {
      var k, D, E;
      return v(), S("div", {
        ref_key: "floatingRef",
        ref: l,
        "data-reka-popper-content-wrapper": "",
        dir: h(o),
        style: Ct({
          ...h(R),
          transform: h(U) ? h(R).transform : "translate(0, -200%)",
          minWidth: "max-content",
          zIndex: q.value,
          "--reka-popper-transform-origin": [(k = h(J).transformOrigin) == null ? void 0 : k.x, (D = h(J).transformOrigin) == null ? void 0 : D.y].join(" "),
          ...((E = h(J).hide) == null ? void 0 : E.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        })
      }, [n.memoDependencies ? cg([
        n.asChild,
        n.as,
        O.value,
        M.value,
        h(U),
        ...Object.values(ie.$attrs),
        ...n.memoDependencies
      ], () => (v(), ye(h(vt), Xe({
        key: 0,
        ref: h(i)
      }, ie.$attrs, {
        "as-child": n.asChild,
        as: n.as,
        "data-side": O.value,
        "data-align": M.value,
        style: { animation: h(U) ? void 0 : "none" }
      }), {
        default: re(() => [Oe(ie.$slots, "default")]),
        _: 3
      }, 16, [
        "as-child",
        "as",
        "data-side",
        "data-align",
        "style"
      ])), ae, 0) : (v(), ye(h(vt), Xe({
        key: 1,
        ref: h(i)
      }, ie.$attrs, {
        "as-child": n.asChild,
        as: n.as,
        "data-side": O.value,
        "data-align": M.value,
        dir: h(o),
        style: { animation: h(U) ? void 0 : "none" }
      }), {
        default: re(() => [Oe(ie.$slots, "default")]),
        _: 3
      }, 16, [
        "as-child",
        "as",
        "data-side",
        "data-align",
        "dir",
        "style"
      ]))], 12, Sb);
    };
  }
}), vo = xb;
function Cb(e) {
  const t = Ci({ nonce: /* @__PURE__ */ F() });
  return x(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
const [CR, kb] = /* @__PURE__ */ qt("RovingFocusGroup");
var Ab = /* @__PURE__ */ $e({
  __name: "RovingFocusGroup",
  props: {
    orientation: {
      type: String,
      required: !1,
      default: void 0
    },
    dir: {
      type: String,
      required: !1
    },
    loop: {
      type: Boolean,
      required: !1,
      default: !1
    },
    currentTabStopId: {
      type: [String, null],
      required: !1
    },
    defaultCurrentTabStopId: {
      type: String,
      required: !1
    },
    preventScrollOnEntryFocus: {
      type: Boolean,
      required: !1,
      default: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  emits: ["entryFocus", "update:currentTabStopId"],
  setup(e, { expose: t, emit: n }) {
    const r = e, s = n, { loop: i, orientation: a, dir: o } = /* @__PURE__ */ sn(r), l = ki(o), u = /* @__PURE__ */ Cr(r, "currentTabStopId", s, {
      defaultValue: r.defaultCurrentTabStopId,
      passive: r.currentTabStopId === void 0
    }), c = /* @__PURE__ */ F(!1), d = /* @__PURE__ */ F(!1), f = /* @__PURE__ */ F(0), { getItems: p, CollectionSlot: y } = Mr({ isProvider: !0 });
    function g(P) {
      const I = !d.value;
      if (P.currentTarget && P.target === P.currentTarget && I && !c.value) {
        const R = new CustomEvent(y0, b0);
        if (P.currentTarget.dispatchEvent(R), s("entryFocus", R), !R.defaultPrevented) {
          const T = p().map((z) => z.ref).filter((z) => z.dataset.disabled !== ""), U = T.find((z) => z.getAttribute("data-active") === ""), J = T.find((z) => z.getAttribute("data-highlighted") === ""), O = T.find((z) => z.id === u.value), M = [
            U,
            J,
            O,
            ...T
          ].filter(Boolean);
          _0(M, r.preventScrollOnEntryFocus);
        }
      }
      d.value = !1;
    }
    function b() {
      setTimeout(() => {
        d.value = !1;
      }, 1);
    }
    return t({ getItems: p }), kb({
      loop: i,
      dir: l,
      orientation: a,
      currentTabStopId: u,
      onItemFocus: (P) => {
        u.value = P;
      },
      onItemShiftTab: () => {
        c.value = !0;
      },
      onFocusableItemAdd: () => {
        f.value++;
      },
      onFocusableItemRemove: () => {
        f.value--;
      }
    }), (P, I) => (v(), ye(h(y), null, {
      default: re(() => [oe(h(vt), {
        tabindex: c.value || f.value === 0 ? -1 : 0,
        "data-orientation": h(a),
        as: e.as,
        "as-child": e.asChild,
        dir: h(l),
        style: { outline: "none" },
        onMousedown: I[0] || (I[0] = (R) => d.value = !0),
        onMouseup: b,
        onFocus: g,
        onBlur: I[1] || (I[1] = (R) => c.value = !1)
      }, {
        default: re(() => [Oe(P.$slots, "default")]),
        _: 3
      }, 8, [
        "tabindex",
        "data-orientation",
        "as",
        "as-child",
        "dir"
      ])]),
      _: 3
    }));
  }
}), Rb = Ab;
const [pm] = /* @__PURE__ */ qt("FieldRoot");
var Tb = /* @__PURE__ */ $e({
  __name: "MenuAnchor",
  props: {
    reference: {
      type: null,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  setup(e) {
    const t = e;
    return (n, r) => (v(), ye(h(uo), pn(Pn(t)), {
      default: re(() => [Oe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Eb = Tb;
function Mb() {
  const e = /* @__PURE__ */ F(!1);
  return It(() => {
    ns("keydown", () => {
      e.value = !0;
    }, {
      capture: !0,
      passive: !0
    }), ns(["pointerdown", "pointermove"], () => {
      e.value = !1;
    }, {
      capture: !0,
      passive: !0
    });
  }), e;
}
const Ob = /* @__PURE__ */ Np(Mb), [go, $b] = /* @__PURE__ */ qt(["MenuRoot", "MenuSub"], "MenuContext"), [Iu, Db] = /* @__PURE__ */ qt("MenuRoot");
var qb = /* @__PURE__ */ $e({
  __name: "MenuRoot",
  props: {
    open: {
      type: Boolean,
      required: !1,
      default: !1
    },
    dir: {
      type: String,
      required: !1
    },
    modal: {
      type: Boolean,
      required: !1,
      default: !0
    }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, r = t, { modal: s, dir: i } = /* @__PURE__ */ sn(n), a = ki(i), o = /* @__PURE__ */ Cr(n, "open", r), l = /* @__PURE__ */ F(), u = Ob();
    return $b({
      open: o,
      onOpenChange: (c) => {
        o.value = c;
      },
      content: l,
      onContentChange: (c) => {
        l.value = c;
      }
    }), Db({
      onClose: () => {
        o.value = !1;
      },
      isUsingKeyboardRef: u,
      dir: a,
      modal: s
    }), (c, d) => (v(), ye(h(lo), null, {
      default: re(() => [Oe(c.$slots, "default")]),
      _: 3
    }));
  }
}), Bb = qb;
const [mm, Nb] = /* @__PURE__ */ qt("MenuContent");
var Fb = /* @__PURE__ */ $e({
  __name: "MenuContentImpl",
  props: /* @__PURE__ */ Wf({
    loop: {
      type: Boolean,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    },
    disableOutsideScroll: {
      type: Boolean,
      required: !1
    },
    trapFocus: {
      type: Boolean,
      required: !1
    },
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  }, { ...fm }),
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "entryFocus",
    "openAutoFocus",
    "closeAutoFocus",
    "dismiss"
  ],
  setup(e, { emit: t }) {
    const n = e, r = t, s = go(), i = Iu(), { trapFocus: a, disableOutsidePointerEvents: o, loop: l } = /* @__PURE__ */ sn(n);
    cu(), uu(o.value);
    const u = /* @__PURE__ */ F(""), c = /* @__PURE__ */ F(0), d = /* @__PURE__ */ F(0), f = /* @__PURE__ */ F(null), p = /* @__PURE__ */ F("right"), y = /* @__PURE__ */ F(0), g = /* @__PURE__ */ F(null), b = /* @__PURE__ */ F(), { forwardRef: P, currentElement: I } = tt(), { handleTypeaheadSearch: R } = fu(), T = /* @__PURE__ */ F();
    function U(k) {
      const D = Uc(k, T.value || kt(), I.value, {
        loop: l.value,
        arrowKeyOptions: "vertical",
        dir: i == null ? void 0 : i.dir.value,
        focus: !1,
        attributeName: "[data-reka-collection-item]:not([data-disabled])"
      });
      D && (T.value = D, D.scrollIntoView({ block: "nearest" }));
    }
    function J() {
      T.value && T.value.click();
    }
    const O = /* @__PURE__ */ F(), M = /* @__PURE__ */ F();
    Ae(T, (k) => {
      if (M.value && (k === void 0 || k !== M.value.trigger.value)) {
        if (k === void 0) return;
        M.value.onOpenChange(!1), M.value = void 0;
      }
    }), Ae(I, (k) => {
      s.onContentChange(k);
    }), Er(() => {
      window.clearTimeout(c.value);
    });
    function z(k) {
      var E, X;
      return p.value === ((E = f.value) == null ? void 0 : E.side) && h0(k, (X = f.value) == null ? void 0 : X.area);
    }
    async function q(k) {
      var D;
      r("openAutoFocus", k), !k.defaultPrevented && (k.preventDefault(), (D = I.value) == null || D.focus({ preventScroll: !0 }));
    }
    function K(k) {
      var Ne;
      if (k.defaultPrevented) return;
      const D = k.target, E = D.closest("[data-reka-menu-content]") === k.currentTarget, X = ["input", "textarea"].includes(D.tagName.toLowerCase()), _e = k.ctrlKey || k.altKey || k.metaKey, de = k.key.length === 1, Be = Uc(k, kt(), I.value, {
        loop: l.value,
        arrowKeyOptions: "vertical",
        dir: i == null ? void 0 : i.dir.value,
        focus: !0,
        attributeName: "[data-reka-collection-item]:not([data-disabled])"
      });
      if (Be) return Be == null ? void 0 : Be.focus();
      if (k.code === "Space") return;
      const Ie = ((Ne = b.value) == null ? void 0 : Ne.getItems()) ?? [];
      if (E && (k.key === "Tab" && i.modal.value && k.preventDefault(), !_e && de && !X && R(k.key, Ie)), k.target !== I.value || !d0.includes(k.key)) return;
      k.preventDefault();
      const Pe = [...Ie.map((Me) => Me.ref)];
      Jp.includes(k.key) && Pe.reverse(), Cl(Pe);
    }
    function Y(k) {
      var D, E;
      (E = (D = k == null ? void 0 : k.currentTarget) == null ? void 0 : D.contains) != null && E.call(D, k.target) || (window.clearTimeout(c.value), u.value = "");
    }
    function ie(k) {
      var X;
      if (!ba(k)) return;
      const D = k.target, E = y.value !== k.clientX;
      if ((X = k == null ? void 0 : k.currentTarget) != null && X.contains(D) && E) {
        const _e = k.clientX > y.value ? "right" : "left";
        p.value = _e, y.value = k.clientX;
      }
    }
    function ae(k) {
      ba(k) && O.value && O.value.focus();
    }
    return Nb({
      onItemEnter: (k) => !!z(k),
      onItemLeave: (k) => {
        var E, X;
        return z(k) ? !0 : (["INPUT", "TEXTAREA"].includes(((E = kt()) == null ? void 0 : E.tagName) || "") || (X = I.value) == null || X.focus(), g.value = null, !1);
      },
      onTriggerLeave: (k) => !!z(k),
      searchRef: u,
      highlightedElement: T,
      onKeydownNavigation: U,
      onKeydownEnter: J,
      filterElement: O,
      onFilterElementChange: (k) => {
        O.value = k;
      },
      activeSubmenuContext: M,
      pointerGraceTimerRef: d,
      onPointerGraceIntentChange: (k) => {
        f.value = k;
      }
    }), (k, D) => (v(), ye(h(pu), {
      "as-child": "",
      trapped: h(a),
      onMountAutoFocus: q,
      onUnmountAutoFocus: D[7] || (D[7] = (E) => r("closeAutoFocus", E))
    }, {
      default: re(() => [oe(h(ao), {
        "as-child": "",
        "disable-outside-pointer-events": h(o),
        onEscapeKeyDown: D[2] || (D[2] = (E) => r("escapeKeyDown", E)),
        onPointerDownOutside: D[3] || (D[3] = (E) => r("pointerDownOutside", E)),
        onFocusOutside: D[4] || (D[4] = (E) => r("focusOutside", E)),
        onInteractOutside: D[5] || (D[5] = (E) => r("interactOutside", E)),
        onDismiss: D[6] || (D[6] = (E) => r("dismiss"))
      }, {
        default: re(() => [oe(h(Rb), {
          ref_key: "rovingFocusGroupRef",
          ref: b,
          "current-tab-stop-id": g.value,
          "onUpdate:currentTabStopId": D[0] || (D[0] = (E) => g.value = E),
          "as-child": "",
          orientation: "vertical",
          dir: h(i).dir.value,
          loop: h(l),
          onEntryFocus: D[1] || (D[1] = (E) => {
            r("entryFocus", E), h(i).isUsingKeyboardRef.value || E.preventDefault();
          })
        }, {
          default: re(() => [oe(h(vo), {
            ref: h(P),
            role: "menu",
            as: e.as,
            "as-child": e.asChild,
            "aria-orientation": "vertical",
            "data-reka-menu-content": "",
            "data-state": h(f0)(h(s).open.value),
            dir: h(i).dir.value,
            side: e.side,
            "side-offset": e.sideOffset,
            align: e.align,
            "align-offset": e.alignOffset,
            "avoid-collisions": e.avoidCollisions,
            "collision-boundary": e.collisionBoundary,
            "collision-padding": e.collisionPadding,
            "arrow-padding": e.arrowPadding,
            "prioritize-position": e.prioritizePosition,
            "position-strategy": e.positionStrategy,
            "update-position-strategy": e.updatePositionStrategy,
            sticky: e.sticky,
            "hide-when-detached": e.hideWhenDetached,
            reference: e.reference,
            onKeydown: K,
            onBlur: Y,
            onPointermove: ie,
            onPointerenter: ae
          }, {
            default: re(() => [Oe(k.$slots, "default")]),
            _: 3
          }, 8, [
            "as",
            "as-child",
            "data-state",
            "dir",
            "side",
            "side-offset",
            "align",
            "align-offset",
            "avoid-collisions",
            "collision-boundary",
            "collision-padding",
            "arrow-padding",
            "prioritize-position",
            "position-strategy",
            "update-position-strategy",
            "sticky",
            "hide-when-detached",
            "reference"
          ])]),
          _: 3
        }, 8, [
          "current-tab-stop-id",
          "dir",
          "loop"
        ])]),
        _: 3
      }, 8, ["disable-outside-pointer-events"])]),
      _: 3
    }, 8, ["trapped"]));
  }
}), hm = Fb, Lb = /* @__PURE__ */ $e({
  inheritAttrs: !1,
  __name: "MenuItemImpl",
  props: {
    disabled: {
      type: Boolean,
      required: !1
    },
    textValue: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  setup(e) {
    const t = e, n = mm(), { forwardRef: r, currentElement: s } = tt(), { CollectionItem: i } = Mr(), a = /* @__PURE__ */ F(!1), o = x(() => a.value || s.value != null && n.highlightedElement.value === s.value);
    async function l(c) {
      var d;
      if (!(c.defaultPrevented || !ba(c))) {
        if (t.disabled) n.onItemLeave(c);
        else if (!n.onItemEnter(c)) {
          const p = c.currentTarget;
          n.highlightedElement.value = p, ["INPUT", "TEXTAREA"].includes(((d = kt()) == null ? void 0 : d.tagName) || "") || p.focus({ preventScroll: !0 });
        }
      }
    }
    async function u(c) {
      if (await rt(), c.defaultPrevented || !ba(c) || n.highlightedElement.value !== s.value) return;
      !n.onItemLeave(c) && n.highlightedElement.value === s.value && (n.highlightedElement.value = void 0);
    }
    return (c, d) => (v(), ye(h(i), { value: { textValue: e.textValue } }, {
      default: re(() => [oe(h(vt), Xe({
        ref: h(r),
        role: "menuitem",
        tabindex: "-1"
      }, c.$attrs, {
        as: e.as,
        "as-child": e.asChild,
        "aria-disabled": e.disabled || void 0,
        "data-disabled": e.disabled ? "" : void 0,
        "data-highlighted": o.value ? "" : void 0,
        onPointermove: l,
        onPointerleave: u,
        onFocus: d[0] || (d[0] = async (f) => {
          const p = f.currentTarget;
          await rt(), !(f.defaultPrevented || e.disabled) && (a.value = !0, h(n).highlightedElement.value = p);
        }),
        onBlur: d[1] || (d[1] = async (f) => {
          await rt(), !f.defaultPrevented && (a.value = !1);
        })
      }), {
        default: re(() => [Oe(c.$slots, "default")]),
        _: 3
      }, 16, [
        "as",
        "as-child",
        "aria-disabled",
        "data-disabled",
        "data-highlighted"
      ])]),
      _: 3
    }, 8, ["value"]));
  }
}), Vb = Lb, Ub = /* @__PURE__ */ $e({
  __name: "MenuItem",
  props: {
    disabled: {
      type: Boolean,
      required: !1
    },
    textValue: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, r = t, { forwardRef: s, currentElement: i } = tt(), a = Iu(), o = mm(), l = /* @__PURE__ */ F(!1);
    async function u() {
      const c = i.value;
      if (!n.disabled && c) {
        const d = new CustomEvent(u0, {
          bubbles: !0,
          cancelable: !0
        });
        r("select", d), await rt(), d.defaultPrevented ? l.value = !1 : a.onClose();
      }
    }
    return (c, d) => (v(), ye(Vb, Xe(n, {
      ref: h(s),
      onClick: u,
      onPointerdown: d[0] || (d[0] = () => {
        l.value = !0;
      }),
      onPointerup: d[1] || (d[1] = async (f) => {
        var p;
        await rt(), !f.defaultPrevented && (l.value || (p = f.currentTarget) == null || p.click());
      }),
      onKeydown: d[2] || (d[2] = async (f) => {
        var y;
        const p = h(o).searchRef.value !== "";
        e.disabled || p && f.key === " " || h(xl).includes(f.key) && ((y = f.currentTarget) == null || y.click(), f.preventDefault());
      })
    }), {
      default: re(() => [Oe(c.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Gb = Ub;
const [Hb, jb] = /* @__PURE__ */ qt(["MenuCheckboxItem", "MenuRadioItem"], "MenuItemIndicatorContext");
var zb = /* @__PURE__ */ $e({
  __name: "MenuItemIndicator",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1,
      default: "span"
    }
  },
  setup(e) {
    const t = Hb({ modelValue: /* @__PURE__ */ F(!1) });
    return (n, r) => (v(), ye(h(Ns), { present: e.forceMount || h(ya)(h(t).modelValue.value) || h(t).modelValue.value === !0 }, {
      default: re(() => [oe(h(vt), {
        as: e.as,
        "as-child": e.asChild,
        "data-state": h(Qp)(h(t).modelValue.value)
      }, {
        default: re(() => [Oe(n.$slots, "default")]),
        _: 3
      }, 8, [
        "as",
        "as-child",
        "data-state"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), Kb = zb, Wb = /* @__PURE__ */ $e({
  __name: "MenuCheckboxItem",
  props: {
    modelValue: {
      type: [Boolean, String],
      required: !1,
      default: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    textValue: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  emits: ["select", "update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, r = t, s = ou(n, ["modelValue"]), i = Bs(s), a = /* @__PURE__ */ Cr(n, "modelValue", r);
    return jb({ modelValue: a }), (o, l) => (v(), ye(Gb, Xe({ role: "menuitemcheckbox" }, h(i), {
      "aria-checked": h(ya)(h(a)) ? "mixed" : h(a),
      "data-state": h(Qp)(h(a)),
      onSelect: l[0] || (l[0] = async (u) => {
        r("select", u), h(ya)(h(a)) ? a.value = !0 : a.value = !h(a);
      })
    }), {
      default: re(() => [Oe(o.$slots, "default", {
        checked: h(a),
        modelValue: h(a)
      })]),
      _: 3
    }, 16, ["aria-checked", "data-state"]));
  }
}), Xb = Wb, Yb = /* @__PURE__ */ $e({
  __name: "MenuRootContentModal",
  props: {
    loop: {
      type: Boolean,
      required: !1
    },
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "entryFocus",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const n = e, r = t, s = ar(n, r), i = go(), { forwardRef: a, currentElement: o } = tt();
    return du(o), (l, u) => (v(), ye(hm, Xe(h(s), {
      ref: h(a),
      "trap-focus": h(i).open.value,
      "disable-outside-pointer-events": h(i).open.value,
      "disable-outside-scroll": !0,
      onDismiss: u[0] || (u[0] = (c) => h(i).onOpenChange(!1)),
      onFocusOutside: u[1] || (u[1] = dn((c) => r("focusOutside", c), ["prevent"]))
    }), {
      default: re(() => [Oe(l.$slots, "default")]),
      _: 3
    }, 16, ["trap-focus", "disable-outside-pointer-events"]));
  }
}), Zb = Yb, Jb = /* @__PURE__ */ $e({
  __name: "MenuRootContentNonModal",
  props: {
    loop: {
      type: Boolean,
      required: !1
    },
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "entryFocus",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const s = ar(e, t), i = go();
    return (a, o) => (v(), ye(hm, Xe(h(s), {
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      "disable-outside-scroll": !1,
      onDismiss: o[0] || (o[0] = (l) => h(i).onOpenChange(!1))
    }), {
      default: re(() => [Oe(a.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Qb = Jb, e2 = /* @__PURE__ */ $e({
  __name: "MenuContent",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    loop: {
      type: Boolean,
      required: !1
    },
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "entryFocus",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const s = ar(e, t), i = go(), a = Iu();
    return (o, l) => (v(), ye(h(Ns), { present: e.forceMount || h(i).open.value }, {
      default: re(() => [h(a).modal.value ? (v(), ye(Zb, pn(Xe({ key: 0 }, {
        ...o.$attrs,
        ...h(s)
      })), {
        default: re(() => [Oe(o.$slots, "default")]),
        _: 3
      }, 16)) : (v(), ye(Qb, pn(Xe({ key: 1 }, {
        ...o.$attrs,
        ...h(s)
      })), {
        default: re(() => [Oe(o.$slots, "default")]),
        _: 3
      }, 16))]),
      _: 3
    }, 8, ["present"]));
  }
}), t2 = e2, n2 = /* @__PURE__ */ $e({
  __name: "MenuPortal",
  props: {
    to: {
      type: null,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    defer: {
      type: Boolean,
      required: !1
    },
    forceMount: {
      type: Boolean,
      required: !1
    }
  },
  setup(e) {
    const t = e;
    return (n, r) => (v(), ye(h(oo), pn(Pn(t)), {
      default: re(() => [Oe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), r2 = n2;
const [Ai, s2] = /* @__PURE__ */ qt("PopoverRoot");
var i2 = /* @__PURE__ */ $e({
  __name: "PopoverRoot",
  props: {
    defaultOpen: {
      type: Boolean,
      required: !1,
      default: !1
    },
    open: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    modal: {
      type: Boolean,
      required: !1,
      default: !1
    }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, r = t, { modal: s } = /* @__PURE__ */ sn(n), i = /* @__PURE__ */ Cr(n, "open", r, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    });
    return s2({
      contentId: "",
      triggerId: "",
      modal: s,
      open: i,
      onOpenChange: (l) => {
        i.value = l;
      },
      onOpenToggle: () => {
        i.value = !i.value;
      },
      triggerElement: /* @__PURE__ */ F(),
      hasCustomAnchor: /* @__PURE__ */ F(!1)
    }), (l, u) => (v(), ye(h(lo), null, {
      default: re(() => [Oe(l.$slots, "default", {
        open: h(i),
        close: () => i.value = !1
      })]),
      _: 3
    }));
  }
}), a2 = i2, o2 = /* @__PURE__ */ $e({
  __name: "PopoverContentImpl",
  props: {
    trapFocus: {
      type: Boolean,
      required: !1
    },
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const n = e, r = t, s = Bs(ou(n, "trapFocus", "disableOutsidePointerEvents")), { forwardRef: i } = tt(), a = Ai();
    return cu(), (o, l) => (v(), ye(h(pu), {
      "as-child": "",
      loop: "",
      trapped: e.trapFocus,
      onMountAutoFocus: l[5] || (l[5] = (u) => r("openAutoFocus", u)),
      onUnmountAutoFocus: l[6] || (l[6] = (u) => r("closeAutoFocus", u))
    }, {
      default: re(() => [oe(h(ao), {
        "as-child": "",
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        onPointerDownOutside: l[0] || (l[0] = (u) => r("pointerDownOutside", u)),
        onInteractOutside: l[1] || (l[1] = (u) => r("interactOutside", u)),
        onEscapeKeyDown: l[2] || (l[2] = (u) => r("escapeKeyDown", u)),
        onFocusOutside: l[3] || (l[3] = (u) => r("focusOutside", u)),
        onDismiss: l[4] || (l[4] = (u) => h(a).onOpenChange(!1))
      }, {
        default: re(() => [oe(h(vo), Xe(h(s), {
          id: h(a).contentId,
          ref: h(i),
          "data-state": h(a).open.value ? "open" : "closed",
          "aria-labelledby": h(a).triggerId,
          style: {
            "--reka-popover-content-transform-origin": "var(--reka-popper-transform-origin)",
            "--reka-popover-content-available-width": "var(--reka-popper-available-width)",
            "--reka-popover-content-available-height": "var(--reka-popper-available-height)",
            "--reka-popover-trigger-width": "var(--reka-popper-anchor-width)",
            "--reka-popover-trigger-height": "var(--reka-popper-anchor-height)"
          },
          role: "dialog"
        }), {
          default: re(() => [Oe(o.$slots, "default")]),
          _: 3
        }, 16, [
          "id",
          "data-state",
          "aria-labelledby"
        ])]),
        _: 3
      }, 8, ["disable-outside-pointer-events"])]),
      _: 3
    }, 8, ["trapped"]));
  }
}), vm = o2, l2 = /* @__PURE__ */ $e({
  __name: "PopoverContentModal",
  props: {
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const n = e, r = t, s = Ai(), i = /* @__PURE__ */ F(!1);
    uu(!0);
    const a = ar(n, r), { forwardRef: o, currentElement: l } = tt();
    return du(l), (u, c) => (v(), ye(vm, Xe(h(a), {
      ref: h(o),
      "trap-focus": h(s).open.value,
      "disable-outside-pointer-events": "",
      onCloseAutoFocus: c[0] || (c[0] = dn((d) => {
        var f;
        r("closeAutoFocus", d), i.value || (f = h(s).triggerElement.value) == null || f.focus();
      }, ["prevent"])),
      onPointerDownOutside: c[1] || (c[1] = (d) => {
        r("pointerDownOutside", d);
        const f = d.detail.originalEvent, p = f.button === 0 && f.ctrlKey === !0, y = f.button === 2 || p;
        i.value = y;
      }),
      onFocusOutside: c[2] || (c[2] = dn(() => {
      }, ["prevent"]))
    }), {
      default: re(() => [Oe(u.$slots, "default")]),
      _: 3
    }, 16, ["trap-focus"]));
  }
}), u2 = l2, c2 = /* @__PURE__ */ $e({
  __name: "PopoverContentNonModal",
  props: {
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const n = e, r = t, s = Ai(), i = /* @__PURE__ */ F(!1), a = /* @__PURE__ */ F(!1), o = ar(n, r);
    return (l, u) => (v(), ye(vm, Xe(h(o), {
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: u[0] || (u[0] = (c) => {
        var d;
        r("closeAutoFocus", c), c.defaultPrevented || (i.value || (d = h(s).triggerElement.value) == null || d.focus(), c.preventDefault()), i.value = !1, a.value = !1;
      }),
      onInteractOutside: u[1] || (u[1] = async (c) => {
        var p;
        r("interactOutside", c), c.defaultPrevented || (i.value = !0, c.detail.originalEvent.type === "pointerdown" && (a.value = !0));
        const d = c.target;
        ((p = h(s).triggerElement.value) == null ? void 0 : p.contains(d)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && a.value && c.preventDefault();
      })
    }), {
      default: re(() => [Oe(l.$slots, "default")]),
      _: 3
    }, 16));
  }
}), d2 = c2, f2 = /* @__PURE__ */ $e({
  __name: "PopoverContent",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const n = e, r = t, s = Ai(), i = ar(n, r), { forwardRef: a } = tt();
    return s.contentId || (s.contentId = kr(void 0, "reka-popover-content")), (o, l) => (v(), ye(h(Ns), { present: e.forceMount || h(s).open.value }, {
      default: re(() => [h(s).modal.value ? (v(), ye(u2, Xe({ key: 0 }, h(i), { ref: h(a) }), {
        default: re(() => [Oe(o.$slots, "default")]),
        _: 3
      }, 16)) : (v(), ye(d2, Xe({ key: 1 }, h(i), { ref: h(a) }), {
        default: re(() => [Oe(o.$slots, "default")]),
        _: 3
      }, 16))]),
      _: 3
    }, 8, ["present"]));
  }
}), p2 = f2, m2 = /* @__PURE__ */ $e({
  __name: "PopoverPortal",
  props: {
    to: {
      type: null,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    defer: {
      type: Boolean,
      required: !1
    },
    forceMount: {
      type: Boolean,
      required: !1
    }
  },
  setup(e) {
    const t = e;
    return (n, r) => (v(), ye(h(oo), pn(Pn(t)), {
      default: re(() => [Oe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), h2 = m2, v2 = /* @__PURE__ */ $e({
  __name: "PopoverTrigger",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = Ai(), { forwardRef: r, currentElement: s } = tt();
    return n.triggerId || (n.triggerId = kr(void 0, "reka-popover-trigger")), n.contentId || (n.contentId = kr(void 0, "reka-popover-content")), It(() => {
      n.triggerElement.value = s.value;
    }), (i, a) => (v(), ye($s(h(n).hasCustomAnchor.value ? h(vt) : h(uo)), { "as-child": "" }, {
      default: re(() => [oe(h(vt), {
        id: h(n).triggerId,
        ref: h(r),
        type: e.as === "button" ? "button" : void 0,
        "aria-haspopup": "dialog",
        "aria-expanded": h(n).open.value,
        "aria-controls": h(n).open.value ? h(n).contentId : void 0,
        "data-state": h(n).open.value ? "open" : "closed",
        as: e.as,
        "as-child": t.asChild,
        onClick: h(n).onOpenToggle
      }, {
        default: re(() => [Oe(i.$slots, "default")]),
        _: 3
      }, 8, [
        "id",
        "type",
        "aria-expanded",
        "aria-controls",
        "data-state",
        "as",
        "as-child",
        "onClick"
      ])]),
      _: 3
    }));
  }
}), g2 = v2, y2 = /* @__PURE__ */ $e({
  __name: "DropdownMenuCheckboxItem",
  props: {
    modelValue: {
      type: [Boolean, String],
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    textValue: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  emits: ["select", "update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, s = Kp(t);
    return tt(), (i, a) => (v(), ye(h(Xb), pn(Pn({
      ...n,
      ...h(s)
    })), {
      default: re((o) => [Oe(i.$slots, "default", pn(Pn(o)))]),
      _: 3
    }, 16));
  }
}), b2 = y2;
const [gm, _2] = /* @__PURE__ */ qt("DropdownMenuRoot");
var I2 = /* @__PURE__ */ $e({
  __name: "DropdownMenuRoot",
  props: {
    defaultOpen: {
      type: Boolean,
      required: !1
    },
    open: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    dir: {
      type: String,
      required: !1
    },
    modal: {
      type: Boolean,
      required: !1,
      default: !0
    }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, r = t;
    tt();
    const s = /* @__PURE__ */ Cr(n, "open", r, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), i = /* @__PURE__ */ F(), { modal: a, dir: o } = /* @__PURE__ */ sn(n), l = ki(o);
    return _2({
      open: s,
      onOpenChange: (u) => {
        s.value = u;
      },
      onOpenToggle: () => {
        s.value = !s.value;
      },
      triggerId: "",
      triggerElement: i,
      contentId: "",
      modal: a,
      dir: l
    }), (u, c) => (v(), ye(h(Bb), {
      open: h(s),
      "onUpdate:open": c[0] || (c[0] = (d) => /* @__PURE__ */ We(s) ? s.value = d : null),
      dir: h(l),
      modal: h(a)
    }, {
      default: re(() => [Oe(u.$slots, "default", { open: h(s) })]),
      _: 3
    }, 8, [
      "open",
      "dir",
      "modal"
    ]));
  }
}), w2 = I2, S2 = /* @__PURE__ */ $e({
  inheritAttrs: !1,
  __name: "DropdownMenuContent",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    loop: {
      type: Boolean,
      required: !1
    },
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const s = ar(e, t);
    tt();
    const i = gm(), a = /* @__PURE__ */ F(!1);
    function o(l) {
      l.defaultPrevented || (a.value || setTimeout(() => {
        var u;
        (u = i.triggerElement.value) == null || u.focus();
      }, 0), a.value = !1, l.preventDefault());
    }
    return i.contentId || (i.contentId = kr(void 0, "reka-dropdown-menu-content")), (l, u) => {
      var c;
      return v(), ye(h(t2), Xe({
        id: h(i).contentId,
        "aria-labelledby": (c = h(i)) == null ? void 0 : c.triggerId,
        style: {
          "--reka-dropdown-menu-content-transform-origin": "var(--reka-popper-transform-origin)",
          "--reka-dropdown-menu-content-available-width": "var(--reka-popper-available-width)",
          "--reka-dropdown-menu-content-available-height": "var(--reka-popper-available-height)",
          "--reka-dropdown-menu-trigger-width": "var(--reka-popper-anchor-width)",
          "--reka-dropdown-menu-trigger-height": "var(--reka-popper-anchor-height)"
        }
      }, {
        ...h(s),
        ...h(p0)(l.$attrs)
      }, {
        onCloseAutoFocus: o,
        onInteractOutside: u[0] || (u[0] = (d) => {
          var g;
          if (d.defaultPrevented) return;
          const f = d.detail.originalEvent, p = f.button === 0 && f.ctrlKey === !0, y = f.button === 2 || p;
          (!h(i).modal.value || y) && (a.value = !0), (g = h(i).triggerElement.value) != null && g.contains(d.target) && d.preventDefault();
        })
      }), {
        default: re(() => [Oe(l.$slots, "default")]),
        _: 3
      }, 16, ["id", "aria-labelledby"]);
    };
  }
}), P2 = S2, x2 = /* @__PURE__ */ $e({
  __name: "DropdownMenuItemIndicator",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  setup(e) {
    const t = e;
    return tt(), (n, r) => (v(), ye(h(Kb), pn(Pn(t)), {
      default: re(() => [Oe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), C2 = x2, k2 = /* @__PURE__ */ $e({
  __name: "DropdownMenuPortal",
  props: {
    to: {
      type: null,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    defer: {
      type: Boolean,
      required: !1
    },
    forceMount: {
      type: Boolean,
      required: !1
    }
  },
  setup(e) {
    const t = e;
    return (n, r) => (v(), ye(h(r2), pn(Pn(t)), {
      default: re(() => [Oe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), A2 = k2, R2 = /* @__PURE__ */ $e({
  __name: "DropdownMenuTrigger",
  props: {
    disabled: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = gm(), { forwardRef: r, currentElement: s } = tt();
    return It(() => {
      n.triggerElement = s;
    }), n.triggerId || (n.triggerId = kr(void 0, "reka-dropdown-menu-trigger")), (i, a) => (v(), ye(h(Eb), { "as-child": "" }, {
      default: re(() => [oe(h(vt), {
        id: h(n).triggerId,
        ref: h(r),
        type: e.as === "button" ? "button" : void 0,
        "as-child": t.asChild,
        as: e.as,
        "aria-haspopup": "menu",
        "aria-expanded": h(n).open.value,
        "aria-controls": h(n).open.value ? h(n).contentId : void 0,
        "data-disabled": e.disabled ? "" : void 0,
        disabled: e.disabled,
        "data-state": h(n).open.value ? "open" : "closed",
        onClick: a[0] || (a[0] = async (o) => {
          var l;
          o.defaultPrevented || !e.disabled && o.button === 0 && o.ctrlKey === !1 && ((l = h(n)) == null || l.onOpenToggle(), await rt(), h(n).open.value && o.preventDefault());
        }),
        onKeydown: a[1] || (a[1] = Jr((o) => {
          e.disabled || o.defaultPrevented || (["Enter", " "].includes(o.key) && h(n).onOpenToggle(), o.key === "ArrowDown" && h(n).onOpenChange(!0), [
            "Enter",
            " ",
            "ArrowDown"
          ].includes(o.key) && o.preventDefault());
        }, [
          "enter",
          "space",
          "arrow-down"
        ]))
      }, {
        default: re(() => [Oe(i.$slots, "default")]),
        _: 3
      }, 8, [
        "id",
        "type",
        "as-child",
        "as",
        "aria-expanded",
        "aria-controls",
        "data-disabled",
        "disabled",
        "data-state"
      ])]),
      _: 3
    }));
  }
}), T2 = R2;
const E2 = [
  " ",
  "Enter",
  "ArrowUp",
  "ArrowDown"
], M2 = [" ", "Enter"], gn = 10;
function Sa(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((r) => El(r, t, n)) : El(e, t, n);
}
function El(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : d1(e, t);
}
function O2(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
const $2 = ["value"], [os, ym] = /* @__PURE__ */ qt("SelectRoot");
var D2 = /* @__PURE__ */ $e({
  inheritAttrs: !1,
  __name: "SelectRoot",
  props: {
    open: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    defaultOpen: {
      type: Boolean,
      required: !1
    },
    defaultValue: {
      type: null,
      required: !1
    },
    modelValue: {
      type: null,
      required: !1,
      default: void 0
    },
    nullableValue: {
      type: String,
      required: !1,
      default: ""
    },
    by: {
      type: [String, Function],
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    multiple: {
      type: Boolean,
      required: !1
    },
    autocomplete: {
      type: String,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    name: {
      type: String,
      required: !1
    },
    required: {
      type: Boolean,
      required: !1
    }
  },
  emits: ["update:modelValue", "update:open"],
  setup(e, { emit: t }) {
    const n = e, r = t, { multiple: s, dir: i } = /* @__PURE__ */ sn(n), a = pm(null), o = x(() => n.name ?? (a == null ? void 0 : a.name.value)), l = x(() => a ? n.required || a.required.value : n.required), u = x(() => !!(n.disabled || a != null && a.disabled.value)), c = /* @__PURE__ */ Cr(n, "modelValue", r, {
      defaultValue: n.defaultValue ?? (s.value ? [] : void 0),
      passive: n.modelValue === void 0,
      deep: !0
    }), d = /* @__PURE__ */ Cr(n, "open", r, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), f = /* @__PURE__ */ F(), p = /* @__PURE__ */ F(), y = /* @__PURE__ */ F({
      x: 0,
      y: 0
    }), g = x(() => {
      var J;
      return s.value && Array.isArray(c.value) ? ((J = c.value) == null ? void 0 : J.length) === 0 : Lc(c.value);
    });
    Ae(c, () => {
      a == null || a.reportControlState({ filled: !g.value });
    }), Mr({ isProvider: !0 });
    const b = ki(i), P = M1(f), I = /* @__PURE__ */ F(/* @__PURE__ */ new Set()), R = x(() => Array.from(I.value).map((J) => J.value).join(";"));
    function T(J) {
      let O;
      if (s.value) {
        const M = Array.isArray(c.value) ? [...c.value] : [], z = M.findIndex((q) => El(q, J, n.by));
        z === -1 ? M.push(J) : M.splice(z, 1), O = [...M];
      } else O = J;
      c.value = O, a == null || a.handleControlInput({ value: O });
    }
    function U(J) {
      return Array.from(I.value).find((O) => Sa(J, O.value, n.by));
    }
    return ym({
      triggerElement: f,
      onTriggerChange: (J) => {
        f.value = J;
      },
      valueElement: p,
      onValueElementChange: (J) => {
        p.value = J;
      },
      contentId: "",
      modelValue: c,
      onValueChange: T,
      by: n.by,
      open: d,
      multiple: s,
      required: l,
      onOpenChange: (J) => {
        d.value = J;
      },
      dir: b,
      triggerPointerDownPosRef: y,
      disabled: u,
      isEmptyModelValue: g,
      optionsSet: I,
      onOptionAdd: (J) => {
        const O = U(J.value);
        O && I.value.delete(O), I.value.add(J);
      },
      onOptionRemove: (J) => {
        const O = U(J.value);
        O && I.value.delete(O);
      }
    }), (J, O) => (v(), ye(h(lo), null, {
      default: re(() => [Oe(J.$slots, "default", {
        modelValue: h(c),
        open: h(d)
      }), h(P) && o.value ? (v(), ye(N2, {
        key: R.value,
        "aria-hidden": "true",
        tabindex: "-1",
        multiple: h(s),
        required: l.value,
        name: o.value,
        autocomplete: e.autocomplete,
        disabled: u.value,
        value: h(c)
      }, {
        default: re(() => [h(Lc)(h(c)) ? (v(), S("option", {
          key: 0,
          value: e.nullableValue
        }, null, 8, $2)) : fe("v-if", !0), (v(!0), S(ce, null, De(Array.from(I.value), (M) => (v(), S("option", Xe({ key: M.value ?? "" }, { ref_for: !0 }, M), null, 16))), 128))]),
        _: 1
      }, 8, [
        "multiple",
        "required",
        "name",
        "autocomplete",
        "disabled",
        "value"
      ])) : fe("v-if", !0)]),
      _: 3
    }));
  }
}), q2 = D2, B2 = /* @__PURE__ */ $e({
  __name: "BubbleSelect",
  props: {
    autocomplete: {
      type: String,
      required: !1
    },
    autofocus: {
      type: Boolean,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    form: {
      type: String,
      required: !1
    },
    multiple: {
      type: Boolean,
      required: !1
    },
    name: {
      type: String,
      required: !1
    },
    required: {
      type: Boolean,
      required: !1
    },
    size: {
      type: Number,
      required: !1
    },
    value: {
      type: null,
      required: !1
    }
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ F(), r = os();
    Ae(() => t.value, (i, a) => {
      const o = window.HTMLSelectElement.prototype, u = Object.getOwnPropertyDescriptor(o, "value").set;
      if (i !== a && u && n.value) {
        const c = new Event("change", { bubbles: !0 });
        u.call(n.value, i), n.value.dispatchEvent(c);
      }
    });
    function s(i) {
      r.onValueChange(i.target.value);
    }
    return (i, a) => (v(), ye(h(em), { "as-child": "" }, {
      default: re(() => [m("select", Xe({
        ref_key: "selectElement",
        ref: n
      }, t, { onInput: s }), [Oe(i.$slots, "default")], 16)]),
      _: 3
    }));
  }
}), N2 = B2, F2 = /* @__PURE__ */ $e({
  __name: "SelectPopperPosition",
  props: {
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    align: {
      type: null,
      required: !1,
      default: "start"
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1,
      default: gn
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  setup(e) {
    const n = Bs(e);
    return (r, s) => (v(), ye(h(vo), Xe(h(n), { style: {
      boxSizing: "border-box",
      "--reka-select-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-select-content-available-width": "var(--reka-popper-available-width)",
      "--reka-select-content-available-height": "var(--reka-popper-available-height)",
      "--reka-select-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-select-trigger-height": "var(--reka-popper-anchor-height)"
    } }), {
      default: re(() => [Oe(r.$slots, "default")]),
      _: 3
    }, 16));
  }
}), L2 = F2;
const V2 = {
  onViewportChange: () => {
  },
  itemTextRefCallback: () => {
  },
  itemRefCallback: () => {
  }
}, [ls, bm] = /* @__PURE__ */ qt("SelectContent");
var U2 = /* @__PURE__ */ $e({
  __name: "SelectContentImpl",
  props: {
    position: {
      type: String,
      required: !1,
      default: "item-aligned"
    },
    bodyLock: {
      type: Boolean,
      required: !1,
      default: !0
    },
    loop: {
      type: Boolean,
      required: !1
    },
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    align: {
      type: null,
      required: !1,
      default: "start"
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1,
      default: !0
    }
  },
  emits: [
    "closeAutoFocus",
    "escapeKeyDown",
    "pointerDownOutside"
  ],
  setup(e, { emit: t }) {
    const n = e, r = t, s = os();
    cu(), uu(n.bodyLock);
    const { CollectionSlot: i, getItems: a } = Mr(), o = /* @__PURE__ */ F();
    du(o);
    const { search: l, handleTypeaheadSearch: u } = fu(), c = /* @__PURE__ */ F(), d = /* @__PURE__ */ F(), f = /* @__PURE__ */ F(), p = /* @__PURE__ */ F(!1), y = /* @__PURE__ */ F(!1), g = /* @__PURE__ */ F(!1);
    function b() {
      d.value && o.value && Cl([d.value, o.value]);
    }
    Ae(p, () => {
      b();
    });
    const { onOpenChange: P, triggerPointerDownPosRef: I } = s;
    Zt((O) => {
      if (!o.value) return;
      let M = {
        x: 0,
        y: 0
      };
      const z = (K) => {
        var Y, ie;
        M = {
          x: Math.abs(Math.round(K.pageX) - (((Y = I.value) == null ? void 0 : Y.x) ?? 0)),
          y: Math.abs(Math.round(K.pageY) - (((ie = I.value) == null ? void 0 : ie.y) ?? 0))
        };
      }, q = (K) => {
        var Y;
        K.pointerType !== "touch" && (M.x <= 10 && M.y <= 10 ? K.preventDefault() : (Y = o.value) != null && Y.contains(K.target) || P(!1), document.removeEventListener("pointermove", z), I.value = null);
      };
      I.value !== null && (document.addEventListener("pointermove", z), document.addEventListener("pointerup", q, {
        capture: !0,
        once: !0
      })), O(() => {
        document.removeEventListener("pointermove", z), document.removeEventListener("pointerup", q, { capture: !0 });
      });
    });
    function R(O) {
      const M = O.ctrlKey || O.altKey || O.metaKey;
      if (O.key === "Tab" && O.preventDefault(), O.code === "Space") {
        if (l.value === "") return;
        O.preventDefault();
      }
      if (!M && O.key.length === 1 && u(O.key, a()), [
        "ArrowUp",
        "ArrowDown",
        "Home",
        "End"
      ].includes(O.key)) {
        let q = [...a().map((K) => K.ref)];
        if (["ArrowUp", "End"].includes(O.key) && (q = q.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(O.key)) {
          const K = O.target, Y = q.indexOf(K);
          q = n.loop ? Xp(q, Y + 1) : q.slice(Y + 1);
        }
        setTimeout(() => Cl(q)), O.preventDefault();
      }
    }
    const T = ou(n, "loop"), U = x(() => n.position === "popper" ? T : {}), J = Bs(U.value);
    return bm({
      content: o,
      viewport: c,
      onViewportChange: (O) => {
        c.value = O;
      },
      itemRefCallback: (O, M, z) => {
        const q = !y.value && !z, K = Sa(s.modelValue.value, M, s.by);
        if (s.multiple.value) {
          if (g.value) return;
          (K || q) && (d.value = O, K && (g.value = !0));
        } else (K || q) && (d.value = O);
        q && (y.value = !0);
      },
      selectedItem: d,
      selectedItemText: f,
      onItemLeave: () => {
        var O;
        (O = o.value) == null || O.focus();
      },
      itemTextRefCallback: (O, M, z) => {
        const q = !y.value && !z;
        (Sa(s.modelValue.value, M, s.by) || q) && (f.value = O);
      },
      focusSelectedItem: b,
      position: n.position,
      isPositioned: p,
      searchRef: l
    }), (O, M) => (v(), ye(h(i), null, {
      default: re(() => [oe(h(pu), {
        "as-child": "",
        onMountAutoFocus: M[6] || (M[6] = dn(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: M[7] || (M[7] = (z) => {
          var q;
          r("closeAutoFocus", z), !z.defaultPrevented && ((q = h(s).triggerElement.value) == null || q.focus({ preventScroll: !0 }), z.preventDefault());
        })
      }, {
        default: re(() => [oe(h(ao), {
          "as-child": "",
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onFocusOutside: M[2] || (M[2] = dn(() => {
          }, ["prevent"])),
          onDismiss: M[3] || (M[3] = (z) => h(s).onOpenChange(!1)),
          onEscapeKeyDown: M[4] || (M[4] = (z) => r("escapeKeyDown", z)),
          onPointerDownOutside: M[5] || (M[5] = (z) => r("pointerDownOutside", z))
        }, {
          default: re(() => [(v(), ye($s(e.position === "popper" ? L2 : z2), Xe({
            ...O.$attrs,
            ...h(J)
          }, {
            id: h(s).contentId,
            ref: (z) => {
              if (!z) return;
              const q = h(Un)(z);
              q != null && q.hasAttribute("data-reka-popper-content-wrapper") ? o.value = q.firstElementChild : o.value = q;
            },
            role: "listbox",
            "data-state": h(s).open.value ? "open" : "closed",
            dir: h(s).dir.value,
            style: {
              display: "flex",
              flexDirection: "column",
              outline: "none"
            },
            onContextmenu: M[0] || (M[0] = dn(() => {
            }, ["prevent"])),
            onPlaced: M[1] || (M[1] = (z) => p.value = !0),
            onKeydown: R
          }), {
            default: re(() => [Oe(O.$slots, "default")]),
            _: 3
          }, 16, [
            "id",
            "data-state",
            "dir",
            "onKeydown"
          ]))]),
          _: 3
        }, 8, ["disable-outside-pointer-events"])]),
        _: 3
      })]),
      _: 3
    }));
  }
}), G2 = U2;
const [wu, H2] = /* @__PURE__ */ qt("SelectItemAlignedPosition");
var j2 = /* @__PURE__ */ $e({
  inheritAttrs: !1,
  __name: "SelectItemAlignedPosition",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, r = t, { getItems: s } = Mr(), i = os(), a = ls(), o = /* @__PURE__ */ F(!1), l = /* @__PURE__ */ F(!0), u = /* @__PURE__ */ F(), { forwardRef: c, currentElement: d } = tt(), { viewport: f, selectedItem: p, selectedItemText: y, focusSelectedItem: g } = a;
    function b() {
      if (i.triggerElement.value && i.valueElement.value && u.value && d.value && (f != null && f.value) && (p != null && p.value) && (y != null && y.value)) {
        const R = i.triggerElement.value.getBoundingClientRect(), T = d.value.getBoundingClientRect(), U = i.valueElement.value.getBoundingClientRect(), J = y.value.getBoundingClientRect();
        if (i.dir.value !== "rtl") {
          const G = J.left - T.left, ue = U.left - G, se = R.left - ue, xe = R.width + se, _ = Math.max(xe, T.width), w = window.innerWidth - gn, C = Fc(ue, gn, Math.max(gn, w - _));
          u.value.style.minWidth = `${xe}px`, u.value.style.left = `${C}px`;
        } else {
          const G = T.right - J.right, ue = window.innerWidth - U.right - G, se = window.innerWidth - R.right - ue, xe = R.width + se, _ = Math.max(xe, T.width), w = window.innerWidth - gn, C = Fc(ue, gn, Math.max(gn, w - _));
          u.value.style.minWidth = `${xe}px`, u.value.style.right = `${C}px`;
        }
        const O = s().map((G) => G.ref), M = window.innerHeight - gn * 2, z = f.value.scrollHeight, q = window.getComputedStyle(d.value), K = Number.parseInt(q.borderTopWidth, 10), Y = Number.parseInt(q.paddingTop, 10), ie = Number.parseInt(q.borderBottomWidth, 10), ae = Number.parseInt(q.paddingBottom, 10), k = K + Y + z + ae + ie, D = Math.min(p.value.offsetHeight * 5, k), E = window.getComputedStyle(f.value), X = Number.parseInt(E.paddingTop, 10), _e = Number.parseInt(E.paddingBottom, 10), de = R.top + R.height / 2 - gn, Be = M - de, Ie = p.value.offsetHeight / 2, Pe = p.value.offsetTop + Ie, Ne = K + Y + Pe, Me = k - Ne;
        if (Ne <= de) {
          const G = p.value === O.at(-1);
          u.value.style.bottom = "0px";
          const ue = d.value.clientHeight - f.value.offsetTop - f.value.offsetHeight, se = Math.max(Be, Ie + (G ? _e : 0) + ue + ie), xe = Ne + se;
          u.value.style.height = `${xe}px`;
        } else {
          const G = p.value === O[0];
          u.value.style.top = "0px";
          const se = Math.max(de, K + f.value.offsetTop + (G ? X : 0) + Ie) + Me;
          u.value.style.height = `${se}px`, f.value.scrollTop = Ne - de + f.value.offsetTop;
        }
        u.value.style.margin = `${gn}px 0`, u.value.style.minHeight = `${D}px`, u.value.style.maxHeight = `${M}px`, r("placed"), requestAnimationFrame(() => o.value = !0);
      }
    }
    const P = /* @__PURE__ */ F("");
    It(async () => {
      await rt(), b(), d.value && (P.value = window.getComputedStyle(d.value).zIndex);
    });
    function I(R) {
      R && l.value === !0 && (b(), g == null || g(), l.value = !1);
    }
    return k1(i.triggerElement, () => {
      b();
    }), H2({
      contentWrapper: u,
      shouldExpandOnScrollRef: o,
      onScrollButtonChange: I
    }), (R, T) => (v(), S("div", {
      ref_key: "contentWrapperElement",
      ref: u,
      style: Ct({
        display: "flex",
        flexDirection: "column",
        position: "fixed",
        zIndex: P.value
      })
    }, [oe(h(vt), Xe({
      ref: h(c),
      style: {
        boxSizing: "border-box",
        maxHeight: "100%"
      }
    }, {
      ...R.$attrs,
      ...n
    }), {
      default: re(() => [Oe(R.$slots, "default")]),
      _: 3
    }, 16)], 4));
  }
}), z2 = j2, K2 = /* @__PURE__ */ $e({
  inheritAttrs: !1,
  __name: "SelectProvider",
  props: { context: {
    type: Object,
    required: !0
  } },
  setup(e) {
    return ym(e.context), bm(V2), (n, r) => Oe(n.$slots, "default");
  }
}), W2 = K2;
const X2 = { key: 1 };
var Y2 = /* @__PURE__ */ $e({
  inheritAttrs: !1,
  __name: "SelectContent",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    position: {
      type: String,
      required: !1
    },
    bodyLock: {
      type: Boolean,
      required: !1
    },
    loop: {
      type: Boolean,
      required: !1
    },
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    }
  },
  emits: [
    "closeAutoFocus",
    "escapeKeyDown",
    "pointerDownOutside"
  ],
  setup(e, { emit: t }) {
    const n = e, s = ar(n, t), i = os(), a = /* @__PURE__ */ F();
    It(() => {
      a.value = new DocumentFragment();
    });
    const o = /* @__PURE__ */ F(), l = x(() => n.forceMount || i.open.value), u = /* @__PURE__ */ F(l.value);
    let c;
    function d() {
      c && (clearTimeout(c), c = void 0);
    }
    return Ae(l, (f, p, y) => {
      d(), c = setTimeout(() => {
        u.value = l.value, c = void 0;
      }), y(d);
    }), Er(d), (f, p) => {
      var y;
      return l.value || u.value || (y = o.value) != null && y.present ? (v(), ye(h(Ns), {
        key: 0,
        ref_key: "presenceRef",
        ref: o,
        present: l.value
      }, {
        default: re(() => [oe(G2, pn(Pn({
          ...h(s),
          ...f.$attrs
        })), {
          default: re(() => [Oe(f.$slots, "default")]),
          _: 3
        }, 16)]),
        _: 3
      }, 8, ["present"])) : a.value ? (v(), S("div", X2, [(v(), ye(Si, { to: a.value }, [oe(W2, { context: h(i) }, {
        default: re(() => [Oe(f.$slots, "default")]),
        _: 3
      }, 8, ["context"])], 8, ["to"]))])) : fe("v-if", !0);
    };
  }
}), Z2 = Y2;
const [_m, J2] = /* @__PURE__ */ qt("SelectItem");
var Q2 = /* @__PURE__ */ $e({
  __name: "SelectItem",
  props: {
    value: {
      type: null,
      required: !0
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    textValue: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, r = t, { disabled: s } = /* @__PURE__ */ sn(n), i = os(), a = ls(), { forwardRef: o, currentElement: l } = tt(), { CollectionItem: u } = Mr(), c = x(() => {
      var T;
      return Sa((T = i.modelValue) == null ? void 0 : T.value, n.value, i.by);
    }), d = /* @__PURE__ */ F(!1), f = /* @__PURE__ */ F(n.textValue ?? ""), p = kr(void 0, "reka-select-item-text"), y = "select.select";
    async function g(T) {
      if (T.defaultPrevented) return;
      const U = {
        originalEvent: T,
        value: n.value
      };
      au(y, b, U);
    }
    async function b(T) {
      await rt(), r("select", T), !T.defaultPrevented && (s.value || (i.onValueChange(n.value), i.multiple.value || i.onOpenChange(!1)));
    }
    async function P(T) {
      var U, J;
      await rt(), !T.defaultPrevented && (s.value ? (U = a.onItemLeave) == null || U.call(a) : (J = T.currentTarget) == null || J.focus({ preventScroll: !0 }));
    }
    async function I(T) {
      var U;
      await rt(), !T.defaultPrevented && T.currentTarget === kt() && ((U = a.onItemLeave) == null || U.call(a));
    }
    async function R(T) {
      var J;
      await rt(), !(T.defaultPrevented || ((J = a.searchRef) == null ? void 0 : J.value) !== "" && T.key === " ") && (M2.includes(T.key) && g(T), T.key === " " && T.preventDefault());
    }
    if (n.value === "") throw new Error("A <SelectItem /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
    return It(() => {
      l.value && a.itemRefCallback(l.value, n.value, n.disabled);
    }), J2({
      value: n.value,
      disabled: s,
      textId: p,
      isSelected: c,
      onItemTextChange: (T) => {
        f.value = ((f.value || (T == null ? void 0 : T.textContent)) ?? "").trim();
      }
    }), (T, U) => (v(), ye(h(u), { value: { textValue: f.value } }, {
      default: re(() => [oe(h(vt), {
        ref: h(o),
        role: "option",
        "aria-labelledby": h(p),
        "data-highlighted": d.value ? "" : void 0,
        "aria-selected": c.value,
        "data-state": c.value ? "checked" : "unchecked",
        "aria-disabled": h(s) || void 0,
        "data-disabled": h(s) ? "" : void 0,
        tabindex: h(s) ? void 0 : -1,
        as: e.as,
        "as-child": e.asChild,
        onFocus: U[0] || (U[0] = (J) => d.value = !0),
        onBlur: U[1] || (U[1] = (J) => d.value = !1),
        onPointerup: g,
        onPointerdown: U[2] || (U[2] = (J) => {
          J.currentTarget.focus({ preventScroll: !0 });
        }),
        onTouchend: U[3] || (U[3] = dn(() => {
        }, ["prevent", "stop"])),
        onPointermove: P,
        onPointerleave: I,
        onKeydown: R
      }, {
        default: re(() => [Oe(T.$slots, "default", { selected: c.value })]),
        _: 3
      }, 8, [
        "aria-labelledby",
        "data-highlighted",
        "aria-selected",
        "data-state",
        "aria-disabled",
        "data-disabled",
        "tabindex",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["value"]));
  }
}), e_ = Q2, t_ = /* @__PURE__ */ $e({
  __name: "SelectItemIndicator",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1,
      default: "span"
    }
  },
  setup(e) {
    const { forwardRef: t } = tt(), n = _m();
    return (r, s) => (v(), ye(h(Ns), { present: e.forceMount || h(n).isSelected.value }, {
      default: re(() => [oe(h(vt), {
        ref: h(t),
        "aria-hidden": "true",
        "data-state": h(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: re(() => [Oe(r.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), n_ = t_, r_ = /* @__PURE__ */ $e({
  inheritAttrs: !1,
  __name: "SelectItemText",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1,
      default: "span"
    }
  },
  setup(e) {
    const t = e, n = os(), r = ls(), s = _m(), { forwardRef: i, currentElement: a } = tt(), o = x(() => {
      var l, u;
      return {
        value: s.value,
        disabled: s.disabled.value,
        textContent: ((l = a.value) == null ? void 0 : l.textContent) ?? ((u = s.value) == null ? void 0 : u.toString()) ?? ""
      };
    });
    return It(() => {
      a.value && (s.onItemTextChange(a.value), r.itemTextRefCallback(a.value, s.value, s.disabled.value), n.onOptionAdd(o.value));
    }), Er(() => {
      n.onOptionRemove(o.value);
    }), (l, u) => (v(), ye(h(vt), Xe({
      id: h(s).textId,
      ref: h(i)
    }, {
      ...t,
      ...l.$attrs
    }), {
      default: re(() => [Oe(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), s_ = r_, i_ = /* @__PURE__ */ $e({
  __name: "SelectPortal",
  props: {
    to: {
      type: null,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    defer: {
      type: Boolean,
      required: !1
    },
    forceMount: {
      type: Boolean,
      required: !1
    }
  },
  setup(e) {
    const t = e;
    return (n, r) => (v(), ye(h(oo), pn(Pn(t)), {
      default: re(() => [Oe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), a_ = i_, o_ = /* @__PURE__ */ $e({
  __name: "SelectScrollButtonImpl",
  emits: ["autoScroll"],
  setup(e, { emit: t }) {
    const n = t, { getItems: r } = Mr(), s = ls(), i = /* @__PURE__ */ F(null);
    function a() {
      i.value !== null && (window.clearInterval(i.value), i.value = null);
    }
    Zt(() => {
      const u = r().map((c) => c.ref).find((c) => c === kt());
      u == null || u.scrollIntoView({ block: "nearest" });
    });
    function o() {
      i.value === null && (i.value = window.setInterval(() => {
        n("autoScroll");
      }, 50));
    }
    function l() {
      var u;
      (u = s.onItemLeave) == null || u.call(s), i.value === null && (i.value = window.setInterval(() => {
        n("autoScroll");
      }, 50));
    }
    return Jt(() => a()), (u, c) => {
      var d;
      return v(), ye(h(vt), Xe({
        "aria-hidden": "true",
        style: { flexShrink: 0 }
      }, (d = u.$parent) == null ? void 0 : d.$props, {
        onPointerdown: o,
        onPointermove: l,
        onPointerleave: c[0] || (c[0] = () => {
          a();
        })
      }), {
        default: re(() => [Oe(u.$slots, "default")]),
        _: 3
      }, 16);
    };
  }
}), Im = o_, l_ = /* @__PURE__ */ $e({
  __name: "SelectScrollDownButton",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  setup(e) {
    const t = ls(), n = t.position === "item-aligned" ? wu() : void 0, { forwardRef: r, currentElement: s } = tt(), i = /* @__PURE__ */ F(!1);
    return Zt((a) => {
      var l, u;
      if ((l = t.viewport) != null && l.value && ((u = t.isPositioned) != null && u.value)) {
        let d = function() {
          const f = c.scrollHeight - c.clientHeight;
          i.value = Math.ceil(c.scrollTop) < f;
        };
        var o = d;
        const c = t.viewport.value;
        d(), c.addEventListener("scroll", d), a(() => c.removeEventListener("scroll", d));
      }
    }), Ae(s, () => {
      s.value && (n == null || n.onScrollButtonChange(s.value));
    }), (a, o) => i.value ? (v(), ye(Im, {
      key: 0,
      ref: h(r),
      onAutoScroll: o[0] || (o[0] = () => {
        const { viewport: l, selectedItem: u } = h(t);
        l != null && l.value && (u != null && u.value) && (l.value.scrollTop = l.value.scrollTop + u.value.offsetHeight);
      })
    }, {
      default: re(() => [Oe(a.$slots, "default")]),
      _: 3
    }, 512)) : fe("v-if", !0);
  }
}), u_ = l_, c_ = /* @__PURE__ */ $e({
  __name: "SelectScrollUpButton",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  setup(e) {
    const t = ls(), n = t.position === "item-aligned" ? wu() : void 0, { forwardRef: r, currentElement: s } = tt(), i = /* @__PURE__ */ F(!1);
    return Zt((a) => {
      var l, u;
      if ((l = t.viewport) != null && l.value && ((u = t.isPositioned) != null && u.value)) {
        let d = function() {
          i.value = c.scrollTop > 0;
        };
        var o = d;
        const c = t.viewport.value;
        d(), c.addEventListener("scroll", d), a(() => c.removeEventListener("scroll", d));
      }
    }), Ae(s, () => {
      s.value && (n == null || n.onScrollButtonChange(s.value));
    }), (a, o) => i.value ? (v(), ye(Im, {
      key: 0,
      ref: h(r),
      onAutoScroll: o[0] || (o[0] = () => {
        const { viewport: l, selectedItem: u } = h(t);
        l != null && l.value && (u != null && u.value) && (l.value.scrollTop = l.value.scrollTop - u.value.offsetHeight);
      })
    }, {
      default: re(() => [Oe(a.$slots, "default")]),
      _: 3
    }, 512)) : fe("v-if", !0);
  }
}), d_ = c_, f_ = /* @__PURE__ */ $e({
  __name: "SelectTrigger",
  props: {
    disabled: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = os(), { forwardRef: r, currentElement: s } = tt(), i = x(() => {
      var q;
      return ((q = n.disabled) == null ? void 0 : q.value) || t.disabled;
    });
    n.contentId || (n.contentId = kr(void 0, "reka-select-content")), It(() => {
      n.onTriggerChange(s.value);
    });
    const a = pm(null), o = Av();
    function l() {
      return o.id ?? (a == null ? void 0 : a.fieldId.value);
    }
    function u() {
      const q = (K, Y) => [K, Y].filter(Boolean).join(" ") || void 0;
      return {
        ...a == null ? void 0 : a.dataAttributes.value,
        id: l(),
        "aria-labelledby": q(o["aria-labelledby"], a == null ? void 0 : a.labelId.value),
        "aria-describedby": q(o["aria-describedby"], a == null ? void 0 : a.describedBy.value),
        "aria-invalid": o["aria-invalid"] ?? ((a == null ? void 0 : a.invalid.value) || void 0)
      };
    }
    function c() {
      a == null || a.handleControlFocus();
    }
    function d() {
      a == null || a.handleControlBlur();
    }
    let f;
    It(() => {
      f = a == null ? void 0 : a.registerControl({
        id: l,
        element: () => s.value,
        getValue: () => n.modelValue.value,
        required: () => {
          var q;
          return !!((q = n.required) != null && q.value);
        }
      });
    }), Jt(() => f == null ? void 0 : f());
    const { getItems: p } = Mr(), { search: y, handleTypeaheadSearch: g, resetTypeahead: b } = fu();
    function P() {
      i.value || (n.onOpenChange(!0), b());
    }
    function I(q) {
      P(), n.triggerPointerDownPosRef.value = {
        x: Math.round(q.pageX),
        y: Math.round(q.pageY)
      };
    }
    function R(q) {
      return q.button === 0 && q.ctrlKey === !1;
    }
    let T = !1;
    function U(q) {
      if (q.defaultPrevented) return;
      if (q.pointerType === "touch") return q.preventDefault();
      const K = q.target;
      K.hasPointerCapture(q.pointerId) && K.releasePointerCapture(q.pointerId), R(q) && (I(q), T = !0);
    }
    function J(q) {
      q.defaultPrevented || R(q) && q.preventDefault();
    }
    function O(q) {
      var K;
      if (q.defaultPrevented) {
        T = !1;
        return;
      }
      T || (K = q.currentTarget) == null || K.focus(), T = !1;
    }
    function M(q) {
      q.defaultPrevented || (q.preventDefault(), q.pointerType === "touch" && I(q));
    }
    function z(q) {
      if (q.defaultPrevented) return;
      const K = y.value !== "";
      !(q.ctrlKey || q.altKey || q.metaKey) && q.key.length === 1 && g(q.key, p()), !(K && q.key === " ") && E2.includes(q.key) && (P(), q.preventDefault());
    }
    return (q, K) => (v(), ye(h(uo), {
      "as-child": "",
      reference: e.reference
    }, {
      default: re(() => {
        var Y, ie, ae, k;
        return [oe(h(vt), Xe(u(), {
          ref: h(r),
          role: "combobox",
          type: e.as === "button" ? "button" : void 0,
          "aria-controls": h(n).open.value ? h(n).contentId : void 0,
          "aria-expanded": h(n).open.value || !1,
          "aria-required": (Y = h(n).required) == null ? void 0 : Y.value,
          "aria-autocomplete": "none",
          disabled: i.value,
          dir: (ie = h(n)) == null ? void 0 : ie.dir.value,
          "data-state": (ae = h(n)) != null && ae.open.value ? "open" : "closed",
          "data-disabled": i.value ? "" : void 0,
          "data-placeholder": h(O2)((k = h(n).modelValue) == null ? void 0 : k.value) ? "" : void 0,
          "as-child": e.asChild,
          as: e.as,
          onClick: O,
          onPointerdown: U,
          onMousedown: J,
          onFocus: c,
          onBlur: d,
          onPointerup: M,
          onKeydown: z
        }), {
          default: re(() => [Oe(q.$slots, "default")]),
          _: 3
        }, 16, [
          "type",
          "aria-controls",
          "aria-expanded",
          "aria-required",
          "disabled",
          "dir",
          "data-state",
          "data-disabled",
          "data-placeholder",
          "as-child",
          "as"
        ])];
      }),
      _: 3
    }, 8, ["reference"]));
  }
}), p_ = f_, m_ = /* @__PURE__ */ $e({
  __name: "SelectViewport",
  props: {
    nonce: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    }
  },
  setup(e) {
    const t = e, { nonce: n } = /* @__PURE__ */ sn(t), r = Cb(n), s = ls(), i = s.position === "item-aligned" ? wu() : void 0, { forwardRef: a, currentElement: o } = tt();
    It(() => {
      s == null || s.onViewportChange(o.value);
    });
    const l = /* @__PURE__ */ F(0);
    function u(c) {
      const d = c.currentTarget, { shouldExpandOnScrollRef: f, contentWrapper: p } = i ?? {};
      if (f != null && f.value && (p != null && p.value)) {
        const y = Math.abs(l.value - d.scrollTop);
        if (y > 0) {
          const g = window.innerHeight - gn * 2, b = Number.parseFloat(p.value.style.minHeight), P = Number.parseFloat(p.value.style.height), I = Math.max(b, P);
          if (I < g) {
            const R = I + y, T = Math.min(g, R), U = R - T;
            p.value.style.height = `${T}px`, p.value.style.bottom === "0px" && (d.scrollTop = U > 0 ? U : 0, p.value.style.justifyContent = "flex-end");
          }
        }
      }
      l.value = d.scrollTop;
    }
    return (c, d) => (v(), S(ce, null, [oe(h(vt), Xe({
      ref: h(a),
      "data-reka-select-viewport": "",
      role: "presentation"
    }, {
      ...c.$attrs,
      ...t
    }, {
      style: {
        position: "relative",
        flex: 1,
        overflow: "hidden auto"
      },
      onScroll: u
    }), {
      default: re(() => [Oe(c.$slots, "default")]),
      _: 3
    }, 16), oe(h(vt), {
      as: "style",
      nonce: h(r)
    }, {
      default: re(() => [...d[0] || (d[0] = [qe(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-select-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-select-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), h_ = m_;
const [yo, v_] = /* @__PURE__ */ qt("TooltipProvider");
var g_ = /* @__PURE__ */ $e({
  inheritAttrs: !1,
  __name: "TooltipProvider",
  props: {
    delayDuration: {
      type: Number,
      required: !1,
      default: 700
    },
    skipDelayDuration: {
      type: Number,
      required: !1,
      default: 300
    },
    disableHoverableContent: {
      type: Boolean,
      required: !1,
      default: !1
    },
    disableClosingTrigger: {
      type: Boolean,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    ignoreNonKeyboardFocus: {
      type: Boolean,
      required: !1,
      default: !1
    },
    content: {
      type: Object,
      required: !1
    }
  },
  setup(e) {
    const t = e, { delayDuration: n, skipDelayDuration: r, disableHoverableContent: s, disableClosingTrigger: i, ignoreNonKeyboardFocus: a, disabled: o, content: l } = /* @__PURE__ */ sn(t);
    tt();
    const u = /* @__PURE__ */ F(!0), c = /* @__PURE__ */ F(!1), { start: d, stop: f } = Lp(() => {
      u.value = !0;
    }, r, { immediate: !1 });
    return v_({
      isOpenDelayed: u,
      delayDuration: n,
      onOpen() {
        f(), u.value = !1;
      },
      onClose() {
        d();
      },
      isPointerInTransitRef: c,
      disableHoverableContent: s,
      disableClosingTrigger: i,
      disabled: o,
      ignoreNonKeyboardFocus: a,
      content: l
    }), (p, y) => Oe(p.$slots, "default");
  }
}), y_ = g_;
const wm = "tooltip.open", [bo, b_] = /* @__PURE__ */ qt("TooltipRoot");
var __ = /* @__PURE__ */ $e({
  __name: "TooltipRoot",
  props: {
    defaultOpen: {
      type: Boolean,
      required: !1,
      default: !1
    },
    open: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    delayDuration: {
      type: Number,
      required: !1,
      default: void 0
    },
    disableHoverableContent: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    disableClosingTrigger: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    disabled: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    ignoreNonKeyboardFocus: {
      type: Boolean,
      required: !1,
      default: void 0
    }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, r = t;
    tt();
    const s = yo(), i = x(() => n.disableHoverableContent ?? s.disableHoverableContent.value), a = x(() => n.disableClosingTrigger ?? s.disableClosingTrigger.value), o = x(() => n.disabled ?? s.disabled.value), l = x(() => n.delayDuration ?? s.delayDuration.value), u = x(() => n.ignoreNonKeyboardFocus ?? s.ignoreNonKeyboardFocus.value), c = /* @__PURE__ */ Cr(n, "open", r, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    });
    Ae(c, (R) => {
      s.onClose && (R ? (s.onOpen(), document.dispatchEvent(new CustomEvent(wm))) : s.onClose());
    });
    const d = /* @__PURE__ */ F(!1), f = /* @__PURE__ */ F(), p = x(() => c.value ? d.value ? "delayed-open" : "instant-open" : "closed"), { start: y, stop: g } = Lp(() => {
      d.value = !0, c.value = !0;
    }, l, { immediate: !1 });
    function b() {
      g(), d.value = !1, c.value = !0;
    }
    function P() {
      g(), c.value = !1;
    }
    function I() {
      y();
    }
    return b_({
      contentId: "",
      open: c,
      stateAttribute: p,
      trigger: f,
      onTriggerChange(R) {
        f.value = R;
      },
      onTriggerEnter() {
        s.isOpenDelayed.value ? I() : b();
      },
      onTriggerLeave() {
        i.value ? P() : g();
      },
      onOpen: b,
      onClose: P,
      disableHoverableContent: i,
      disableClosingTrigger: a,
      disabled: o,
      ignoreNonKeyboardFocus: u
    }), (R, T) => (v(), ye(h(lo), null, {
      default: re(() => [Oe(R.$slots, "default", { open: h(c) })]),
      _: 3
    }));
  }
}), I_ = __, w_ = /* @__PURE__ */ $e({
  __name: "TooltipContentImpl",
  props: {
    ariaLabel: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    as: {
      type: null,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    }
  },
  emits: ["escapeKeyDown", "pointerDownOutside"],
  setup(e, { emit: t }) {
    const n = e, r = t, s = bo(), i = yo(), { forwardRef: a, currentElement: o } = tt(), l = x(() => {
      var c;
      return n.ariaLabel || ((c = o.value) == null ? void 0 : c.textContent);
    }), u = x(() => {
      const { ariaLabel: c, ...d } = n;
      return jp(d, i.content.value ?? {}, {
        side: "top",
        sideOffset: 0,
        align: "center",
        avoidCollisions: !0,
        collisionBoundary: [],
        collisionPadding: 0,
        arrowPadding: 0,
        sticky: "partial",
        hideWhenDetached: !1
      });
    });
    return It(() => {
      ns(window, "scroll", (c) => {
        const d = c.target;
        d != null && d.contains(s.trigger.value) && s.onClose();
      }, { capture: !0 }), ns(document, wm, s.onClose);
    }), (c, d) => (v(), ye(h(ao), {
      "as-child": "",
      "disable-outside-pointer-events": !1,
      onEscapeKeyDown: d[0] || (d[0] = (f) => r("escapeKeyDown", f)),
      onPointerDownOutside: d[1] || (d[1] = (f) => {
        var p;
        h(s).disableClosingTrigger.value && ((p = h(s).trigger.value) != null && p.contains(f.target)) && f.preventDefault(), r("pointerDownOutside", f);
      }),
      onFocusOutside: d[2] || (d[2] = dn(() => {
      }, ["prevent"])),
      onDismiss: d[3] || (d[3] = (f) => h(s).onClose())
    }, {
      default: re(() => [oe(h(vo), Xe({
        ref: h(a),
        "data-state": h(s).stateAttribute.value
      }, {
        ...c.$attrs,
        ...u.value
      }, { style: {
        "--reka-tooltip-content-transform-origin": "var(--reka-popper-transform-origin)",
        "--reka-tooltip-content-available-width": "var(--reka-popper-available-width)",
        "--reka-tooltip-content-available-height": "var(--reka-popper-available-height)",
        "--reka-tooltip-trigger-width": "var(--reka-popper-anchor-width)",
        "--reka-tooltip-trigger-height": "var(--reka-popper-anchor-height)"
      } }), {
        default: re(() => [Oe(c.$slots, "default"), oe(h(em), {
          id: h(s).contentId,
          role: "tooltip"
        }, {
          default: re(() => [qe($(l.value), 1)]),
          _: 1
        }, 8, ["id"])]),
        _: 3
      }, 16, ["data-state"])]),
      _: 3
    }));
  }
}), Sm = w_, S_ = /* @__PURE__ */ $e({
  __name: "TooltipContentHoverable",
  props: {
    ariaLabel: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    }
  },
  setup(e) {
    const n = Bs(e), { forwardRef: r, currentElement: s } = tt(), { trigger: i, onClose: a } = bo(), o = yo(), { isPointerInTransit: l, onPointerExit: u } = O1(i, s);
    return o.isPointerInTransitRef = l, u(() => {
      a();
    }), ns(s, "pointermove", (c) => {
      var p, y;
      const d = s.value;
      if (!d || c.pointerType === "touch") return;
      ((y = (p = d.ownerDocument).elementsFromPoint) == null ? void 0 : y.call(p, c.clientX, c.clientY).some((g) => {
        if (d.contains(g)) return !1;
        const b = g.closest("[data-grace-area-trigger]");
        return !!b && b !== i.value;
      })) && a();
    }), (c, d) => (v(), ye(Sm, Xe({ ref: h(r) }, h(n)), {
      default: re(() => [Oe(c.$slots, "default")]),
      _: 3
    }, 16));
  }
}), P_ = S_, x_ = /* @__PURE__ */ $e({
  __name: "TooltipContent",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    ariaLabel: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    }
  },
  emits: ["escapeKeyDown", "pointerDownOutside"],
  setup(e, { emit: t }) {
    const n = e, r = t, s = bo(), i = ar(n, r), { forwardRef: a } = tt();
    return (o, l) => (v(), ye(h(Ns), { present: e.forceMount || h(s).open.value }, {
      default: re(() => [(v(), ye($s(h(s).disableHoverableContent.value ? Sm : P_), Xe({ ref: h(a) }, h(i)), {
        default: re(() => [Oe(o.$slots, "default")]),
        _: 3
      }, 16))]),
      _: 3
    }, 8, ["present"]));
  }
}), C_ = x_, k_ = /* @__PURE__ */ $e({
  __name: "TooltipPortal",
  props: {
    to: {
      type: null,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    defer: {
      type: Boolean,
      required: !1
    },
    forceMount: {
      type: Boolean,
      required: !1
    }
  },
  setup(e) {
    const t = e;
    return (n, r) => (v(), ye(h(oo), pn(Pn(t)), {
      default: re(() => [Oe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), A_ = k_, R_ = /* @__PURE__ */ $e({
  __name: "TooltipTrigger",
  props: {
    reference: {
      type: null,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: null,
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = bo(), r = yo();
    n.contentId || (n.contentId = kr(void 0, "reka-tooltip-content"));
    const { forwardRef: s, currentElement: i } = tt(), a = /* @__PURE__ */ F(!1), o = /* @__PURE__ */ F(!1), l = x(() => n.disabled.value ? {} : {
      click: g,
      focus: p,
      pointermove: d,
      pointerleave: f,
      pointerdown: c,
      blur: y
    });
    Ae(i, (b) => {
      n.onTriggerChange(b);
    }, { immediate: !0 });
    function u() {
      setTimeout(() => {
        a.value = !1;
      }, 1);
    }
    function c() {
      n.open && !n.disableClosingTrigger.value && n.onClose(), a.value = !0, document.addEventListener("pointerup", u, { once: !0 });
    }
    function d(b) {
      b.pointerType !== "touch" && !o.value && !r.isPointerInTransitRef.value && (n.onTriggerEnter(), o.value = !0);
    }
    function f() {
      n.onTriggerLeave(), o.value = !1;
    }
    function p(b) {
      var P, I;
      a.value || n.ignoreNonKeyboardFocus.value && !((I = (P = b.target).matches) != null && I.call(P, ":focus-visible")) || n.onOpen();
    }
    function y() {
      n.onClose();
    }
    function g() {
      n.disableClosingTrigger.value || n.onClose();
    }
    return (b, P) => (v(), ye(h(uo), {
      "as-child": "",
      reference: e.reference ?? h(i)
    }, {
      default: re(() => [oe(h(vt), Xe({
        ref: h(s),
        "aria-describedby": h(n).open.value ? h(n).contentId : void 0,
        "data-state": h(n).stateAttribute.value,
        as: e.as,
        "as-child": t.asChild,
        "data-grace-area-trigger": ""
      }, Cv(l.value)), {
        default: re(() => [Oe(b.$slots, "default")]),
        _: 3
      }, 16, [
        "aria-describedby",
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["reference"]));
  }
}), T_ = R_;
function Pm(e) {
  var t, n, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (n = Pm(e[t])) && (r && (r += " "), r += n);
  } else for (n in e) e[n] && (r && (r += " "), r += n);
  return r;
}
function xm() {
  for (var e, t, n = 0, r = "", s = arguments.length; n < s; n++) (e = arguments[n]) && (t = Pm(e)) && (r && (r += " "), r += t);
  return r;
}
const E_ = (e, t) => {
  const n = new Array(e.length + t.length);
  for (let r = 0; r < e.length; r++)
    n[r] = e[r];
  for (let r = 0; r < t.length; r++)
    n[e.length + r] = t[r];
  return n;
}, M_ = (e, t) => ({
  classGroupId: e,
  validator: t
}), Cm = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
  nextPart: e,
  validators: t,
  classGroupId: n
}), Pa = "-", ad = [], O_ = "arbitrary..", $_ = (e) => {
  const t = q_(e), {
    conflictingClassGroups: n,
    conflictingClassGroupModifiers: r
  } = e;
  return {
    getClassGroupId: (a) => {
      if (a.startsWith("[") && a.endsWith("]"))
        return D_(a);
      const o = a.split(Pa), l = o[0] === "" && o.length > 1 ? 1 : 0;
      return km(o, l, t);
    },
    getConflictingClassGroupIds: (a, o) => {
      if (o) {
        const l = r[a], u = n[a];
        return l ? u ? E_(u, l) : l : u || ad;
      }
      return n[a] || ad;
    }
  };
}, km = (e, t, n) => {
  if (e.length - t === 0)
    return n.classGroupId;
  const s = e[t], i = n.nextPart.get(s);
  if (i) {
    const u = km(e, t + 1, i);
    if (u) return u;
  }
  const a = n.validators;
  if (a === null)
    return;
  const o = t === 0 ? e.join(Pa) : e.slice(t).join(Pa), l = a.length;
  for (let u = 0; u < l; u++) {
    const c = a[u];
    if (c.validator(o))
      return c.classGroupId;
  }
}, D_ = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
  return r ? O_ + r : void 0;
})(), q_ = (e) => {
  const {
    theme: t,
    classGroups: n
  } = e;
  return B_(n, t);
}, B_ = (e, t) => {
  const n = Cm();
  for (const r in e) {
    const s = e[r];
    Su(s, n, r, t);
  }
  return n;
}, Su = (e, t, n, r) => {
  const s = e.length;
  for (let i = 0; i < s; i++) {
    const a = e[i];
    N_(a, t, n, r);
  }
}, N_ = (e, t, n, r) => {
  if (typeof e == "string") {
    F_(e, t, n);
    return;
  }
  if (typeof e == "function") {
    L_(e, t, n, r);
    return;
  }
  V_(e, t, n, r);
}, F_ = (e, t, n) => {
  const r = e === "" ? t : Am(t, e);
  r.classGroupId = n;
}, L_ = (e, t, n, r) => {
  if (U_(e)) {
    Su(e(r), t, n, r);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(M_(n, e));
}, V_ = (e, t, n, r) => {
  const s = Object.entries(e), i = s.length;
  for (let a = 0; a < i; a++) {
    const [o, l] = s[a];
    Su(l, Am(t, o), n, r);
  }
}, Am = (e, t) => {
  let n = e;
  const r = t.split(Pa), s = r.length;
  for (let i = 0; i < s; i++) {
    const a = r[i];
    let o = n.nextPart.get(a);
    o || (o = Cm(), n.nextPart.set(a, o)), n = o;
  }
  return n;
}, U_ = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, G_ = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null);
  const s = (i, a) => {
    n[i] = a, t++, t > e && (t = 0, r = n, n = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(i) {
      let a = n[i];
      if (a !== void 0)
        return a;
      if ((a = r[i]) !== void 0)
        return s(i, a), a;
    },
    set(i, a) {
      i in n ? n[i] = a : s(i, a);
    }
  };
}, Qs = "!", od = ":", H_ = [], ld = (e, t, n, r, s) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: n,
  maybePostfixModifierPosition: r,
  isExternal: s
}), j_ = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: n
  } = e;
  let r = (s) => {
    const i = [];
    let a = 0, o = 0, l = 0, u;
    const c = s.length;
    for (let b = 0; b < c; b++) {
      const P = s[b];
      if (a === 0 && o === 0) {
        if (P === od) {
          i.push(s.slice(l, b)), l = b + 1;
          continue;
        }
        if (P === "/") {
          u = b;
          continue;
        }
      }
      if (P === "[") a++;
      else if (P === "]") a--;
      else if (P === "(") o++;
      else if (P === ")") o--;
      else if (P === "\\") b++;
      else if (P === '"' || P === "'")
        for (; ++b < c; ) {
          const I = s[b];
          if (I === "\\") b++;
          else if (I === P) break;
        }
    }
    const d = i.length === 0 ? s : s.slice(l);
    let f = d, p = !1;
    d.endsWith(Qs) ? (f = d.slice(0, -1), p = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      d.startsWith(Qs) && (f = d.slice(1), p = !0)
    );
    const y = p && d.startsWith(Qs) ? Qs.length : 0, g = u && u > l ? u - l - y : void 0;
    return ld(i, p, f, g);
  };
  if (t) {
    const s = t + od, i = r;
    r = (a) => a.startsWith(s) ? i(a.slice(s.length)) : ld(H_, !1, a, void 0, !0);
  }
  if (n) {
    const s = r;
    r = (i) => n({
      className: i,
      parseClassName: s
    });
  }
  return r;
}, z_ = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.orderSensitiveModifiers.forEach((n, r) => {
    t.set(n, 1e6 + r);
  }), (n) => {
    const r = [];
    let s = [];
    for (let i = 0; i < n.length; i++) {
      const a = n[i], o = a[0] === "[", l = t.has(a);
      o || l ? (s.length > 0 && (s.sort(), r.push(...s), s = []), r.push(a)) : s.push(a);
    }
    return s.length > 0 && (s.sort(), r.push(...s)), r;
  };
}, K_ = (e) => ({
  cache: G_(e.cacheSize),
  parseClassName: j_(e),
  sortModifiers: z_(e),
  postfixLookupClassGroupIds: W_(e),
  ...$_(e)
}), W_ = (e) => {
  const t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
  if (n)
    for (let r = 0; r < n.length; r++)
      t[n[r]] = !0;
  return t;
}, X_ = /\s+/, Y_ = (e, t) => {
  const {
    parseClassName: n,
    getClassGroupId: r,
    getConflictingClassGroupIds: s,
    sortModifiers: i,
    postfixLookupClassGroupIds: a
  } = t, o = [], l = e.trim().split(X_);
  let u = "";
  for (let c = l.length - 1; c >= 0; c -= 1) {
    const d = l[c], {
      isExternal: f,
      modifiers: p,
      hasImportantModifier: y,
      baseClassName: g,
      maybePostfixModifierPosition: b
    } = n(d);
    if (f) {
      u = d + (u.length > 0 ? " " + u : u);
      continue;
    }
    let P = !!b, I;
    if (P) {
      const O = g.substring(0, b);
      I = r(O);
      const M = I && a[I] ? r(g) : void 0;
      M && M !== I && (I = M, P = !1);
    } else
      I = r(g);
    if (!I) {
      if (!P) {
        u = d + (u.length > 0 ? " " + u : u);
        continue;
      }
      if (I = r(g), !I) {
        u = d + (u.length > 0 ? " " + u : u);
        continue;
      }
      P = !1;
    }
    const R = p.length === 0 ? "" : p.length === 1 ? p[0] : i(p).join(":"), T = y ? R + Qs : R, U = T + I;
    if (o.indexOf(U) > -1)
      continue;
    o.push(U);
    const J = s(I, P);
    for (let O = 0; O < J.length; ++O) {
      const M = J[O];
      o.push(T + M);
    }
    u = d + (u.length > 0 ? " " + u : u);
  }
  return u;
}, Z_ = (...e) => {
  let t = 0, n, r, s = "";
  for (; t < e.length; )
    (n = e[t++]) && (r = Rm(n)) && (s && (s += " "), s += r);
  return s;
}, Rm = (e) => {
  if (typeof e == "string")
    return e;
  let t, n = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (t = Rm(e[r])) && (n && (n += " "), n += t);
  return n;
}, ud = (e, ...t) => {
  let n, r, s, i;
  const a = (l) => {
    const u = t.reduce((c, d) => d(c), e());
    return n = K_(u), r = n.cache.get, s = n.cache.set, i = o, o(l);
  }, o = (l) => {
    const u = r(l);
    if (u)
      return u;
    const c = Y_(l, n);
    return s(l, c), c;
  };
  return i = a, (...l) => i(Z_(...l));
}, J_ = [], St = (e) => {
  const t = (n) => n[e] || J_;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, Tm = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Em = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Q_ = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, eI = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, tI = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, Mm = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, nI = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, rI = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, sI = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, mr = (e) => Q_.test(e), Ke = (e) => !!e && !Number.isNaN(Number(e)), Rn = (e) => !!e && Number.isInteger(Number(e)), Wo = (e) => e.endsWith("%") && Ke(e.slice(0, -1)), Kn = (e) => eI.test(e), Om = () => !0, iI = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  tI.test(e) && !Mm.test(e)
), aI = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  nI.test(e) && !Mm.test(e)
), Pu = () => !1, oI = (e) => rI.test(e), lI = (e) => sI.test(e), uI = (e) => !Te(e) && !Ee(e), cI = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), dI = (e) => lr(e, qm, Pu), Te = (e) => Tm.test(e), Fr = (e) => lr(e, Bm, iI), fI = (e) => lr(e, Nm, aI), pI = (e) => lr(e, SI, Ke), mI = (e) => lr(e, Lm, Om), hI = (e) => lr(e, Fm, Pu), vI = (e) => lr(e, $m, Pu), gI = (e) => lr(e, Dm, lI), Hi = (e) => lr(e, Vm, oI), Ee = (e) => Em.test(e), fs = (e) => $r(e, Bm), yI = (e) => $r(e, Nm, !0), bI = (e) => $r(e, Fm), cd = (e) => $r(e, $m), _I = (e) => $r(e, qm), II = (e) => $r(e, Dm), ji = (e) => $r(e, Vm, !0), wI = (e) => $r(e, Lm, !0), lr = (e, t, n) => {
  const r = Tm.exec(e);
  return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, $r = (e, t, n = !1) => {
  const r = Em.exec(e);
  return r ? r[1] ? t(r[1]) : n : !1;
}, $m = (e) => e === "position" || e === "percentage", Dm = (e) => e === "image" || e === "url", qm = (e) => e === "length" || e === "size" || e === "bg-size", Bm = (e) => e === "length", Nm = (e) => e !== "color", SI = (e) => e === "number", Fm = (e) => e === "family-name", Lm = (e) => e === "number" || e === "weight", Vm = (e) => e === "shadow", dd = () => {
  const e = St("color"), t = St("font"), n = St("text"), r = St("font-weight"), s = St("tracking"), i = St("leading"), a = St("breakpoint"), o = St("container"), l = St("spacing"), u = St("radius"), c = St("shadow"), d = St("inset-shadow"), f = St("text-shadow"), p = St("drop-shadow"), y = St("blur"), g = St("perspective"), b = St("aspect"), P = St("ease"), I = St("animate"), R = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], T = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], U = () => [...T(), Ee, Te], J = () => ["auto", "hidden", "clip", "visible", "scroll"], O = () => ["auto", "contain", "none"], M = () => [Ee, Te, l], z = () => [mr, "full", "auto", ...M()], q = () => [Rn, "none", "subgrid", Ee, Te], K = () => ["auto", {
    span: ["full", Rn, Ee, Te]
  }, Rn, Ee, Te], Y = () => [Rn, "auto", Ee, Te], ie = () => ["auto", "min", "max", "fr", Ee, Te], ae = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], k = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], D = () => ["auto", ...M()], E = () => [mr, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...M()], X = () => [o, mr, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...M()], _e = () => [mr, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...M()], de = () => [e, Ee, Te], Be = () => [...T(), cd, vI, {
    position: [Ee, Te]
  }], Ie = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], Pe = () => ["auto", "cover", "contain", _I, dI, {
    size: [Ee, Te]
  }], Ne = () => [Wo, fs, Fr], Me = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    u,
    Ee,
    Te
  ], ke = () => ["", Ke, fs, Fr], G = () => ["solid", "dashed", "dotted", "double"], ue = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], se = () => [Ke, Wo, yI, fI], xe = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    y,
    Ee,
    Te
  ], _ = () => ["none", Ke, Ee, Te], w = () => ["none", Ke, Ee, Te], C = () => [Ke, Ee, Te], A = () => [mr, "full", ...M()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [Kn],
      breakpoint: [Kn],
      color: [Om],
      container: [Kn],
      "drop-shadow": [Kn],
      ease: ["in", "out", "in-out"],
      font: [uI],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [Kn],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [Kn],
      shadow: [Kn],
      spacing: ["px", Ke],
      text: [Kn],
      "text-shadow": [Kn],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", mr, Te, Ee, b]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Container Type
       * @see https://tailwindcss.com/docs/responsive-design#container-queries
       */
      "container-type": [{
        "@container": ["", "normal", "size", Ee, Te]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [cI],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [Ke, "auto", Te, Ee, o]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": R()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": R()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only"],
      /**
       * Not Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      "not-sr": ["not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: U()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: J()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": J()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": J()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: O()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": O()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": O()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: z()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": z()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": z()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": z(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: z()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": z(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: z()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": z()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": z()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: z()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: z()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: z()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: z()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [Rn, "auto", Ee, Te]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [mr, "full", "auto", o, ...M()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [Ke, mr, "auto", "initial", "none", Ee, Te]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", Ke, Ee, Te]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", Ke, Ee, Te]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Rn, "first", "last", "none", Ee, Te]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": q()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: K()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": Y()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": Y()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": q()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: K()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": Y()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": Y()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": ie()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ie()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: M()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": M()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": M()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...ae(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...k(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...k()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...ae()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...k(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...k(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": ae()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...k(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...k()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: M()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: M()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: M()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: M()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: M()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: M()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: M()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: M()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: M()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: M()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: M()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: D()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: D()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: D()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: D()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: D()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: D()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: D()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: D()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: D()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: D()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: D()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": M()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": M()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: E()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...X()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...X()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...X()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ..._e()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ..._e()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ..._e()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [o, "screen", ...E()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          o,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...E()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          o,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [a]
          },
          ...E()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...E()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...E()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...E()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", n, fs, Fr]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [r, wI, mI]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Wo, Te]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [bI, hI, t]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [Te]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [s, Ee, Te]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [Ke, "none", Ee, Te]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          i,
          ...M()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", Ee, Te]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", Ee, Te]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: de()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: de()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...G(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [Ke, "from-font", "auto", fs, cd, Fr]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: de()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [Ke, "auto", Ee, Te]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: M()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [Rn, Ee, Te]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", Ee, Te]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", Ee, Te]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: Be()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: Ie()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: Pe()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Rn, Ee, Te],
          radial: ["", Ee, Te],
          conic: ["", Rn, Ee, Te]
        }, II, gI]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: de()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: Ne()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: Ne()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: Ne()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: de()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: de()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: de()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: Me()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": Me()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": Me()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": Me()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": Me()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": Me()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": Me()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": Me()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": Me()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": Me()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": Me()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": Me()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": Me()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": Me()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": Me()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: ke()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": ke()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": ke()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": ke()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": ke()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": ke()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": ke()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": ke()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": ke()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": ke()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": ke()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": ke()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": ke()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...G(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...G(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: de()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": de()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": de()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": de()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": de()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": de()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": de()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": de()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": de()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": de()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": de()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: de()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...G(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [Ke, Ee, Te]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", Ke, fs, Fr]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: de()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          // Deprecated since Tailwind CSS v4.0.0
          "inner",
          "none",
          c,
          ji,
          Hi
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: de()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", d, ji, Hi]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": de()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: ke()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: de()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [Ke, Fr]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": de()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": ke()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": de()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", f, ji, Hi]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": de()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [Ke, Ee, Te]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...ue(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": ue()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [Ke]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": se()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": se()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": de()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": de()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": se()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": se()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": de()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": de()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": se()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": se()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": de()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": de()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": se()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": se()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": de()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": de()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": se()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": se()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": de()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": de()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": se()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": se()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": de()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": de()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": se()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": se()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": de()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": de()
      }],
      "mask-image-radial": [{
        "mask-radial": [Ee, Te]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": se()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": se()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": de()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": de()
      }],
      "mask-image-radial-shape": [{
        mask: ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": T()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [Ke]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": se()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": se()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": de()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": de()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: Be()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: Ie()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: Pe()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", Ee, Te]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          Ee,
          Te
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: xe()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [Ke, Ee, Te]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [Ke, Ee, Te]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          p,
          ji,
          Hi
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": de()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", Ke, Ee, Te]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [Ke, Ee, Te]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", Ke, Ee, Te]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [Ke, Ee, Te]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", Ke, Ee, Te]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          Ee,
          Te
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": xe()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [Ke, Ee, Te]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [Ke, Ee, Te]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", Ke, Ee, Te]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [Ke, Ee, Te]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", Ke, Ee, Te]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [Ke, Ee, Te]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [Ke, Ee, Te]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", Ke, Ee, Te]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": M()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": M()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": M()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", Ee, Te]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [Ke, "initial", Ee, Te]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", P, Ee, Te]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [Ke, Ee, Te]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", I, Ee, Te]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [g, Ee, Te]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": U()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: _()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": _()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": _()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": _()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: w()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": w()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": w()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": w()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: C()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": C()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": C()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [Ee, Te, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: U()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: A()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": A()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": A()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": A()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      /**
       * Zoom
       * @see https://tailwindcss.com/docs/zoom
       */
      zoom: [{
        zoom: [Rn, Ee, Te]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: de()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: de()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", Ee, Te]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scrollbar Thumb Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": de()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": de()
      }],
      /**
       * Scrollbar Gutter
       * @see https://tailwindcss.com/docs/scrollbar-gutter
       */
      "scrollbar-gutter": [{
        "scrollbar-gutter": ["auto", "stable", "both"]
      }],
      /**
       * Scrollbar Width
       * @see https://tailwindcss.com/docs/scrollbar-width
       */
      "scrollbar-w": [{
        scrollbar: ["auto", "thin", "none"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": M()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": M()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": M()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": M()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": M()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": M()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": M()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": M()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": M()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": M()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": M()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": M()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": M()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": M()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": M()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": M()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": M()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": M()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": M()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": M()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": M()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": M()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", Ee, Te]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...de()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [Ke, fs, Fr, pI]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...de()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      "container-named": ["container-type"],
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["start", "end", "right", "left"],
      "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      "place-content": ["align-content", "justify-content"],
      "place-items": ["align-items", "justify-items"],
      "place-self": ["align-self", "justify-self"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["ps", "pe", "pr", "pl"],
      py: ["pbs", "pbe", "pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["ms", "me", "mr", "ml"],
      my: ["mbs", "mbe", "mt", "mb"],
      size: ["w", "h"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
      // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
      // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
      sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
      "not-sr": ["sr"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
      "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
      "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
      "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
      "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
      "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
      "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
      "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
      "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
      "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
      "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*`: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying in Tailwind's CSS.
      "font-size": ["leading"]
    },
    postfixLookupClassGroups: ["container-type"],
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, PI = (e, {
  cacheSize: t,
  prefix: n,
  experimentalParseClassName: r,
  extend: s = {},
  override: i = {}
}) => (ys(e, "cacheSize", t), ys(e, "prefix", n), ys(e, "experimentalParseClassName", r), zi(e.theme, i.theme), zi(e.classGroups, i.classGroups), zi(e.conflictingClassGroups, i.conflictingClassGroups), zi(e.conflictingClassGroupModifiers, i.conflictingClassGroupModifiers), ys(e, "postfixLookupClassGroups", i.postfixLookupClassGroups), ys(e, "orderSensitiveModifiers", i.orderSensitiveModifiers), Ki(e.theme, s.theme), Ki(e.classGroups, s.classGroups), Ki(e.conflictingClassGroups, s.conflictingClassGroups), Ki(e.conflictingClassGroupModifiers, s.conflictingClassGroupModifiers), Ml(e, s, "postfixLookupClassGroups"), Ml(e, s, "orderSensitiveModifiers"), e), ys = (e, t, n) => {
  n !== void 0 && (e[t] = n);
}, zi = (e, t) => {
  if (t)
    for (const n in t)
      ys(e, n, t[n]);
}, Ki = (e, t) => {
  if (t)
    for (const n in t)
      Ml(e, t, n);
}, Ml = (e, t, n) => {
  const r = t[n];
  r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, xI = (e, ...t) => typeof e == "function" ? ud(dd, e, ...t) : ud(() => PI(dd(), e), ...t), CI = xI({ prefix: "ui" });
function Ss(...e) {
  return CI(xm(e));
}
const kI = { class: "ui:grid ui:min-w-0 ui:flex-1 ui:grid-cols-[minmax(0,1fr)] ui:text-left" }, fd = "__empty__", Kt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Select",
  props: {
    modelValue: [String, Number],
    options: { type: Array, required: !0 },
    placeholder: { type: String, default: "" },
    disabled: Boolean,
    dark: Boolean,
    class: [String, Object, Array]
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: t }) {
    const n = e, r = t, s = (l) => l === "" || l == null ? fd : l, i = /* @__PURE__ */ F(!1), a = x(() => n.options.find((l) => l.value === (n.modelValue ?? "")));
    function o(l) {
      const u = l === fd ? "" : l;
      u !== (n.modelValue ?? "") && (r("update:modelValue", u), r("change", u));
    }
    return (l, u) => (v(), ye(h(q2), {
      open: i.value,
      "onUpdate:open": u[1] || (u[1] = (c) => i.value = c),
      "model-value": s(e.modelValue),
      disabled: e.disabled,
      "onUpdate:modelValue": o
    }, {
      default: re(() => [
        oe(h(p_), Xe(l.$attrs, {
          "data-slot": "select-trigger",
          class: h(Ss)(
            "ui-select ui:inline-flex ui:h-9 ui:min-w-0 ui:max-w-full ui:items-center ui:justify-between ui:gap-2 ui:border ui:pr-2.5 ui:pl-3 ui:text-sm ui:whitespace-nowrap ui:outline-none ui:transition-[border-color,box-shadow]",
            "ui:disabled:cursor-not-allowed",
            n.class
          )
        }), {
          default: re(() => [
            m("span", kI, [
              (v(!0), S(ce, null, De(e.options, (c) => (v(), S("span", {
                key: c.value,
                class: "ui:invisible ui:col-start-1 ui:row-start-1 ui:h-0 ui:truncate",
                "aria-hidden": "true"
              }, $(c.label), 1))), 128)),
              m("span", {
                class: Ge(["ui:col-start-1 ui:row-start-1 ui:truncate", { "ui:opacity-60": !a.value }])
              }, $(a.value ? a.value.label : e.placeholder), 3)
            ]),
            u[2] || (u[2] = m("svg", {
              class: "ui:size-4 ui:shrink-0 ui:opacity-55",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "aria-hidden": "true"
            }, [
              m("path", { d: "m6 9 6 6 6-6" })
            ], -1))
          ]),
          _: 1
        }, 16, ["class"]),
        oe(h(a_), null, {
          default: re(() => [
            oe(h(Z2), {
              "data-slot": "select-content",
              position: "popper",
              "side-offset": 6,
              "collision-padding": 8,
              class: Ge(h(Ss)(
                "ui:z-[200] ui:flex ui:max-h-[min(20rem,var(--reka-select-content-available-height))] ui:min-w-(--reka-select-trigger-width) ui:max-w-[min(32rem,calc(100vw-1rem))] ui:flex-col ui:overflow-hidden ui:border ui:text-sm"
              )),
              onKeydown: u[0] || (u[0] = Jr(dn((c) => i.value = !1, ["stop", "prevent"]), ["esc"]))
            }, {
              default: re(() => [
                oe(h(d_), {
                  class: "ui:flex ui:h-6 ui:shrink-0 ui:items-center ui:justify-center ui:opacity-55",
                  "aria-hidden": "true"
                }, {
                  default: re(() => [...u[3] || (u[3] = [
                    m("svg", {
                      class: "ui:size-4",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "aria-hidden": "true"
                    }, [
                      m("path", { d: "m18 15-6-6-6 6" })
                    ], -1)
                  ])]),
                  _: 1
                }),
                oe(h(h_), { class: "ui:p-1" }, {
                  default: re(() => [
                    (v(!0), S(ce, null, De(e.options, (c) => (v(), ye(h(e_), {
                      key: c.value,
                      value: s(c.value),
                      disabled: c.disabled,
                      "data-slot": "select-item",
                      class: Ge(h(Ss)(
                        "ui:relative ui:flex ui:cursor-pointer ui:items-center ui:py-2 ui:pr-9 ui:pl-3 ui:leading-snug ui:outline-none ui:select-none ui:data-[state=checked]:font-semibold ui:data-[disabled]:cursor-default ui:data-[disabled]:opacity-45"
                      ))
                    }, {
                      default: re(() => [
                        oe(h(s_), null, {
                          default: re(() => [
                            qe($(c.label), 1)
                          ]),
                          _: 2
                        }, 1024),
                        oe(h(n_), { class: "ui:absolute ui:right-3 ui:inline-flex" }, {
                          default: re(() => [...u[4] || (u[4] = [
                            m("svg", {
                              class: "ui:size-4",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              "stroke-width": "2.4",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "aria-hidden": "true"
                            }, [
                              m("path", { d: "M20 6 9 17l-5-5" })
                            ], -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 2
                    }, 1032, ["value", "disabled", "class"]))), 128))
                  ]),
                  _: 1
                }),
                oe(h(u_), {
                  class: "ui:flex ui:h-6 ui:shrink-0 ui:items-center ui:justify-center ui:opacity-55",
                  "aria-hidden": "true"
                }, {
                  default: re(() => [...u[5] || (u[5] = [
                    m("svg", {
                      class: "ui:size-4",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "aria-hidden": "true"
                    }, [
                      m("path", { d: "m6 9 6 6 6-6" })
                    ], -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["class"])
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["open", "model-value", "disabled"]));
  }
}), AI = {
  PM: { label: "원심 펌프", rotating: !0 },
  CC: { label: "원심 압축기", rotating: !0 },
  RC: { label: "왕복동 압축기", rotating: !0 },
  FN: { label: "팬", rotating: !0 },
  BL: { label: "블로워", rotating: !0 },
  EX: { label: "익스팬더", rotating: !0 },
  ST: { label: "스팀 터빈", rotating: !0 },
  MT: { label: "모터", rotating: !0 },
  GB: { label: "증속 기어박스", rotating: !0 },
  tower: { label: "탑조" },
  vessel: { label: "압력용기" },
  drum: { label: "수평 드럼" },
  exchanger: { label: "셸·튜브 열교환기" },
  heater: { label: "가열로" },
  box: { label: "인라인 혼합기" },
  reservoir: { label: "윤활유 저장조" },
  terminal: { label: "공정 경계점" }
}, RI = /* @__PURE__ */ new Set(["DS", "DR", "SP", "SEP"]);
function TI(e, t) {
  return t.kind === "vessel" && e === "LUBE" ? "reservoir" : t.kind === "vessel" && RI.has(e) ? "drum" : t.kind;
}
const EI = (e) => {
  var t;
  return ((t = AI[e]) == null ? void 0 : t.label) ?? "설비";
}, MI = window.refineryModel, xu = Object.entries(MI).flatMap(([e, t]) => Object.entries(t.nodes).filter(([, n]) => n.group).map(([n, r]) => ({
  plant: e,
  equipmentId: n,
  equipmentKey: `${e}_${n}`,
  name: r.name,
  metadata: { "설비 유형": EI(TI(n, r)) },
  // 유형 이름은 제품의 3D 분류표(catalog.js) 그대로
  tags: (r.sensors || []).map((s) => ({ tagId: s.id, label: s.name, unit: s.unit, value: 0 })),
  sensors: (r.sensors || []).map((s) => ({ sensorId: s.id, label: s.name }))
}))), bi = [
  ["CDU", "P-8101B", "nelson:PI-P8101B-A:2"],
  ["CDU", "P-8101A", "nelson:PI-8101A:2"],
  ["HOU", "P-2101", "nelson:PI-2101A:2"],
  ["HOU", "C-2201", "nelson:PI-2201B:1"],
  ["RFCC", "P-1301A", "nelson:FI-P-1301A:1"],
  ["RFCC", "P-1101A", "pca:P-1101A:T2=36.057:Q=7.242"],
  ["RHDS", "P-3102", "nelson:TI-F-P3102:2"],
  ["VRDS", "M-4102", "nelson:SI-M4102:2"],
  ["VRDS", "C-4102", "nelson:SI-C4102:2"],
  ["VRDS", "C-4101", "nelson:TI-S-C4101:2"]
], pd = 4, OI = 3500, $I = 12e3, nn = /* @__PURE__ */ Yt({ alarms: [], round: 0, full: !1 });
let Ps = null;
function Cu(e, t) {
  const [n, r, s] = bi[e];
  return {
    plant: n,
    alarm_id: `demo-${nn.round}-${e + 1}`,
    equip_id: r,
    status: "OPENED",
    evidence: [s],
    priority_score: 1,
    occurred_at: new Date(t).toISOString(),
    last_hit_at: new Date(t + 4 * 6e4).toISOString(),
    cleared_at: null
  };
}
function Um() {
  nn.round++;
  const e = Date.now();
  nn.alarms = bi.slice(0, pd).map((t, n) => Cu(n, e - (pd - n) * 6e4)), Gm();
}
function Gm() {
  clearTimeout(Ps);
  const e = nn.alarms.length;
  if (e >= bi.length) {
    Ps = setTimeout(Um, $I);
    return;
  }
  Ps = setTimeout(() => {
    nn.alarms = [...nn.alarms, Cu(e, Date.now())], Gm();
  }, OI);
}
function DI() {
  Hm(), nn.round = 0;
  const e = Date.now();
  nn.alarms = bi.map((t, n) => Cu(n, e - (bi.length - n) * 6e4));
}
function qI() {
  nn.full ? DI() : Ps || Um();
}
function Hm() {
  clearTimeout(Ps), Ps = null;
}
const BI = () => [["CDU_P-8102A", 60], ["HOU_P-2101", 65]].map(([e, t], n) => ({
  alarm_id: `demo-h${n}`,
  equipment_id: e,
  handling_status: "IN_PROGRESS",
  updated_at: new Date(Date.now() - t * 6e4).toISOString()
}));
function jm(e) {
  let t = 2166136261;
  for (const n of e) t = Math.imul(t ^ n.charCodeAt(0), 16777619);
  return () => (t = Math.imul(t ^ t >>> 15, 2246822507), t = Math.imul(t ^ t >>> 13, 3266489909), ((t ^= t >>> 16) >>> 0) / 4294967296);
}
const NI = (e) => 1 + jm(e)() * 40, FI = (e) => {
  var t;
  return ((t = xu.flatMap((n) => n.tags).find((n) => n.tagId === e)) == null ? void 0 : t.unit) ?? "";
};
function LI({ tag_id: e, start_at: t, end_at: n, max_points: r = 120, bucket_seconds: s }) {
  const i = jm(e), a = 1 + i() * 40, o = Date.parse(t + "+09:00"), l = Date.parse(n + "+09:00"), u = Date.now(), c = s ? Math.max(2, Math.round((l - o) / 1e3 / s)) : r, d = a * (s ? 8e-4 + i() * 12e-4 : 22e-4), f = s ? { size: a * (4e-3 + i() * 0.01), turns: 1 + i() * 3, phase: i() * Math.PI * 2 } : null, p = Array.from({ length: c }, (y, g) => {
    const b = o + (l - o) * g / (c - 1), P = b > u ? null : a + (i() - 0.5) * 2 * d + (f ? f.size * Math.sin(f.phase + g / c * f.turns * Math.PI * 2) : b > (o + l) / 2 ? d * 0.7 : 0);
    return { timestamp: b, mean: P, min: P, max: P, missingCount: 0 };
  });
  return {
    points: p,
    unit: FI(e),
    sourceRows: p.filter((y) => y.mean != null).length,
    bucketSeconds: s ?? null,
    startMs: o,
    endMs: l,
    maxPoints: c
  };
}
const VI = (e) => xu.filter((t) => t.plant === e.toUpperCase()).flatMap((t) => t.tags.map((n) => ({ equip_id: t.equipmentId, tag_id: n.tagId, value: NI(n.tagId), measured_at: (/* @__PURE__ */ new Date()).toISOString() })));
class zm extends Error {
  constructor(t, n, r) {
    super(r), this.status = t, this.code = n;
  }
}
const vn = async () => {
  throw new zm(404, "DEMO", "데모에는 서버가 없습니다.");
};
async function UI(e) {
  var r;
  const t = new URL(e, "http://demo.local"), n = (r = /^\/plants\/([^/]+)\/current-values$/.exec(t.pathname)) == null ? void 0 : r[1];
  if (n) return { values: VI(n) };
  if (t.pathname === "/alarms/ae-tag-intervals") {
    const s = t.searchParams.get("plant"), i = t.searchParams.get("equip_id");
    return { items: nn.alarms.filter((a) => a.plant === s && a.equip_id === i).flatMap((a) => {
      var l;
      const o = (l = /^nelson:([^:]+):/.exec(a.evidence[0])) == null ? void 0 : l[1];
      return o ? [{ alarm_id: a.alarm_id, tag_id: o, started_at: a.occurred_at, ended_at: null }] : [];
    }) };
  }
  return vn();
}
const qn = {
  get: UI,
  post: vn,
  put: vn,
  patch: vn,
  delete: vn,
  postFile: vn,
  download: vn,
  login: vn,
  signup: vn,
  restore: vn,
  logout: vn,
  stream: async () => {
  }
}, GI = Date.now(), Es = {
  status: async () => ({}),
  dashboard: async () => ({ datasetId: "demo", endMs: GI, equipment: xu }),
  equipment: async () => ({ items: [] }),
  tags: async () => ({ items: [] }),
  series: async (e) => LI(e),
  // 태그별 추이 해석은 서버 기능이라 만들지 않는다. 404 로 답하면 제품이 '미연결'로 보인다.
  trendAnalysis: async () => {
    throw new zm(404, "DEMO", "데모에는 추이 해석이 없습니다.");
  }
};
let _n = null;
const is = (e) => new Date(e + 9 * 36e5).toISOString().slice(0, 19), Xo = () => _n, ku = (e) => _n == null ? void 0 : _n.equipment.find((t) => t.equipmentKey === e), HI = (e) => Object.fromEntries(((e == null ? void 0 : e.sensors) || []).map((t) => [t.sensorId, t.label]));
function _i(e, t = []) {
  for (const n of e) {
    const r = t.find((i) => i.tagId === n);
    if (r) return r;
    const s = t.filter((i) => typeof i.tagId == "string" && i.tagId.trim().toLowerCase() === n.toLowerCase());
    if (s.length === 1) return s[0];
  }
  return null;
}
async function jI(e, t, n) {
  const r = (f) => String(f ?? "").trim().toLowerCase(), s = r(e.plant), i = r(e.equip_id);
  if (!s || !i || !n.length) return [];
  const a = (f) => r(f == null ? void 0 : f.plant) === s && [f == null ? void 0 : f.equipmentId, f == null ? void 0 : f.equipmentKey, f == null ? void 0 : f.displayEquipmentId].some((p) => r(p) === i), o = !!(t != null && t.equipmentKey && a(t));
  let l = o ? t.equipmentKey : null;
  if (!l) {
    const { items: f } = await Es.equipment(), p = f.filter((y) => y.status === "COMPLETE" && y.equipmentKey && a(y));
    if (p.length !== 1) return [];
    l = p[0].equipmentKey;
  }
  const u = (f) => o ? _i([f], t.tags) : null;
  let c = [];
  if (n.some((f) => !u(f)))
    try {
      c = (await Es.tags(l)).items;
    } catch (f) {
      if (!n.some(u)) throw f;
    }
  const d = n.map((f) => u(f) || _i([f], c)).filter(Boolean);
  return [...new Map(d.map((f) => [f.tagId, f])).values()].map((f) => ({ equipmentKey: l, tag: f }));
}
async function zI() {
  const e = await Es.dashboard();
  return _n = { ...e, equipment: e.equipment.map((t) => ({ ...t, assessmentStatus: "PENDING", metadata: Object.fromEntries(Object.entries(t.metadata || {}).filter(([n]) => n !== "상태")), tags: t.tags.map(({ quality: n, ...r }) => ({ ...r, assessmentStatus: "PENDING" })) })) }, {
    mode: "mock",
    dataSource: "data-v3",
    snapshot: _n,
    alarms: [],
    asOf: e.endMs == null ? "" : is(e.endMs),
    equipment: _n.equipment.map((t) => {
      var n, r, s, i, a;
      return {
        ...t,
        equipmentId: t.equipmentKey,
        displayEquipmentId: t.equipmentId,
        zoneId: t.plant,
        type: ((n = t.metadata) == null ? void 0 : n["대표 설비 유형"]) || ((r = t.metadata) == null ? void 0 : r["설비 유형"]) || ((s = t.metadata) == null ? void 0 : s["설비 종류"]) || "회전기계",
        model: ((i = t.metadata) == null ? void 0 : i.모델명) || ((a = t.metadata) == null ? void 0 : a.모델) || "자료 없음",
        age: null,
        aliases: [t.equipmentKey, t.equipmentId, t.name],
        sensors: t.tags.map((o) => ({ ...o, sensorId: o.tagId })),
        dataSource: "data-v3"
      };
    })
  };
}
function KI(e) {
  return e > 0 ? { bucket_seconds: e / 1e3 } : { max_points: 1200 };
}
async function WI(e, t, n, r) {
  const s = ku(e), i = s == null ? void 0 : s.tags.find((d) => d.tagId === t);
  if (!i) throw new Error("해당 설비에 연결되지 않은 태그입니다.");
  const a = await Es.series({ tag_id: t, start_at: n.start, end_at: n.end, ...KI(r) }), o = a.points.filter((d) => d.mean != null), l = o.length ? Math.max(...o.map((d) => d.max)) : null, u = o.length ? Math.min(...o.map((d) => d.min)) : null, c = a.points.reduce((d, f) => d + f.missingCount, 0);
  return {
    ...a,
    dataSource: "data-v3",
    tagId: t,
    label: i.label,
    intervalMs: i.intervalMs,
    threshold: null,
    mode: "mock",
    assessmentStatus: "PENDING",
    missingCount: c,
    points: a.points.map(({ goodCount: d, badCount: f, uncertainCount: p, scanOffCount: y, quality: g, ...b }) => ({ ...b, t: b.timestamp, value: b.mean, ma: null })),
    anomalyZones: [],
    failures: [],
    errors: [],
    analysis: { minimum: u, maximum: l, unit: fn(a.unit), direction: "판정 미연결", text: `${i.label}: ${a.sourceRows.toLocaleString()}개 원본 표본을 ${a.points.length}개 구간으로 집계했습니다. 원시 최댓값 ${l ?? "자료 없음"} ${fn(a.unit)}. 측정값 결측 ${c}건입니다. 원본 상태 라벨은 판정에 사용하지 않습니다.` }
  };
}
function XI(e) {
  const t = ku(e);
  if (!t) throw new Error("설비 자료를 찾을 수 없습니다.");
  return { ...t, failures: [], errors: [], maint: [], stats: {}, metadata: t.metadata, dataSource: "data-v3" };
}
function ta(e = 7) {
  if ((_n == null ? void 0 : _n.endMs) == null) return null;
  const t = Math.ceil(_n.endMs / 6e4) * 6e4;
  return { start: is(t - Math.round(e * 864e5)).slice(0, 16), end: is(t).slice(0, 16) };
}
const Qr = (e) => Array.isArray(e) ? e.map(Qr) : e && typeof e == "object" ? Object.fromEntries(Object.entries(e).map(([t, n]) => [t.replace(/([a-z0-9])([A-Z])/g, (r, s, i) => `${s}_${i.toLowerCase()}`), Qr(n)])) : e, Ol = (e) => Array.isArray(e) ? e.map(Ol) : e && typeof e == "object" ? Object.fromEntries(Object.entries(e).map(([t, n]) => [t.replace(/_([a-z])/g, (r, s) => s.toUpperCase()), Ol(n)])) : e;
function Wi(e, t) {
  const n = new URL(e, "http://monitoring.local"), r = { ...Object.fromEntries(n.searchParams), ...t }, s = new URLSearchParams(Qr(r)).toString();
  return "/monitoring" + n.pathname.replace(/^\/api\/v1/, "") + (s ? `?${s}` : "");
}
const Xi = (e) => {
  if (e.mode !== "mock") throw new Error("업무 데이터의 mode를 확인해 주세요.");
  return Ol(e.data);
}, Tn = {
  get: async (e, t) => Xi(await qn.get(Wi(e, t))),
  post: async (e, t) => Xi(await qn.post(Wi(e), Qr(t))),
  patch: async (e, t) => Xi(await qn.patch(Wi(e), Qr(t))),
  put: async (e, t) => Xi(await qn.put(Wi(e), Qr(t)))
}, YI = [
  ["윤활 부족에 따른 베어링 마모", "진동이 7일간 상승하고 온도·소음 증가", "윤활유 보충 후 베어링 점검·교체", "윤활유 공급량과 온도·소음 확인", 95],
  ["커플링 축정렬 불량", "정비 후 진동 증가, 축방향 진동 동반", "축정렬 재조정 및 진동 재측정", "정비 시각과 축방향 진동 비교", 91],
  ["베어링 손상 초기 징후", "진동이 점진 상승하고 고주파 소음 발생", "베어링 교체 후 정상 복귀 확인", "베어링 소음과 진동 변화 확인", 88],
  ["기초 볼트 체결 이완", "부하 변화 시 진동이 간헐적으로 증가", "체결 상태 복구 및 진동 확인", "볼트 체결과 기초 구조 점검", 84],
  ["회전체 불평형", "회전속도 상승 구간에서 진동 증가", "회전체 균형 조정", "속도별 진동 변화 비교", 81],
  ["흡입 조건 변화", "흡입 압력 변동과 진동이 동시 발생", "흡입 조건 조정 후 추이 확인", "흡입 압력과 진동 시각 대조", 78],
  ["씰 마찰", "특정 운전 구간에서 온도와 진동 상승", "씰 접촉 상태 점검·정비", "씰 주변 온도와 접촉 소음 확인", 74],
  ["윤활유 오염", "진동과 온도가 완만하게 상승", "오염원 점검 및 윤활유 교환", "윤활유 오염 상태 확인", 71],
  ["센서 체결 불량", "정비 직후 진동값 급변, 다른 센서는 안정", "진동 센서 체결·계측 상태 보정", "센서 고정 상태와 인접 태그 비교", 67],
  ["일시적 운전 부하 변화", "부하 증가 후 진동 상승, 이후 원상 복귀", "운전 상태 관찰 및 재측정", "부하 변동과 진동 추이 비교", 63]
];
YI.map(([e, t, n, r, s], i) => ({
  id: `DEMO-CASE-${String(i + 1).padStart(3, "0")}`,
  title: e,
  cause: e,
  precursor: t,
  maintenance: n,
  equipmentId: `DEMO-EQ-${i + 1}`,
  equipmentName: i % 2 ? "비교 압축기 B" : "비교 압축기 A",
  at: `2015-08-${String(3 + i).padStart(2, "0")} 09:00`,
  comp: i === 0 || i === 2 ? "베어링" : "점검 대상 부품",
  similarity: s,
  similarityReason: i === 0 ? "진동 점진 상승·온도 증가·소음 패턴 유사" : t,
  similarityDetails: "MVP 화면 시연용 사전 설정 비교 점수이며 실제 검색 정확도가 아닙니다.",
  steps: [r, "현재 설비의 운전 조건과 사례의 차이 확인", "확인 결과에 따라 정비·관찰 여부 판단"],
  url: `/demo-documents/DEMO-CASE-${String(i + 1).padStart(3, "0")}.md`,
  mode: "mock"
}));
const ZI = (e) => !["COMPLETED", "IGNORED"].includes(e.handlingStatus);
function JI(e, t, n, r, s) {
  const i = new Date(r).getTime(), a = new Date(s).getTime();
  return e.filter((o) => o.equipmentId === t && o.sensorId === n && new Date(o.occurredAt).getTime() >= i && new Date(o.occurredAt).getTime() <= a);
}
function QI(e, t) {
  return e.map((n) => {
    const r = t.filter((a) => a.equipmentId === n.equipmentId), s = r.filter(ZI), i = [...s].sort((a, o) => o.score - a.score)[0];
    return { ...n, alarms: r, activeAlarms: s, severity: (i == null ? void 0 : i.severity) || "", score: (i == null ? void 0 : i.score) || 0, sensor: (i == null ? void 0 : i.sensorId) || "vibration" };
  });
}
const $l = "2015-09-02T12:00", ui = { vibration: "진동", pressure: "압력", volt: "전압", rotate: "회전속도" }, ew = { CRITICAL: "High", WARNING: "Medium", INFO: "Low" }, Dl = (e) => {
  const t = new Date(e), n = (r) => String(r).padStart(2, "0");
  return `${t.getFullYear()}-${n(t.getMonth() + 1)}-${n(t.getDate())}T${n(t.getHours())}:${n(t.getMinutes())}`;
}, Ir = (e = 7) => ({ start: Dl(new Date($l).getTime() - Math.round(e * 864e5)), end: $l }), Au = { "EQ-001": { displayEquipmentId: "C-2100", alias: "2호기 압축기", aliases: ["C-2100", "C2100", "2호기 압축기", "2호기압축기", "HCP-001"] } }, tw = { "C-2301": ["2호기 압축기"] }, ql = /* @__PURE__ */ new Map(), Km = (e) => String(e).replace(/[-\s]/g, "").toLowerCase();
function nw(e = []) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    for (const r of [n.equipmentId, n.displayEquipmentId, ...tw[n.displayEquipmentId] || []]) {
      if (!r) continue;
      const s = Km(r);
      t.set(s, t.has(s) && t.get(s) !== n.equipmentId ? null : n.equipmentId);
    }
  ql.clear();
  for (const [n, r] of t) r && ql.set(n, r);
}
const Qn = (e) => {
  var t;
  return ql.get(Km(e)) || ((t = Object.entries(Au).find(([, n]) => n.aliases.some((r) => r.replace(/[-\s]/g, "").toLowerCase() === String(e).replace(/[-\s]/g, "").toLowerCase()))) == null ? void 0 : t[0]) || e;
}, Xr = (e) => {
  var t;
  return ((t = Au[Qn(e)]) == null ? void 0 : t.displayEquipmentId) || e;
};
function rw(e) {
  const t = Au[e.equipmentId];
  return t ? { ...e, ...t, legacyName: e.name, name: e.name } : { ...e, aliases: [e.equipmentId, e.name], displayEquipmentId: e.equipmentId };
}
function sw(e) {
  const t = /^AL-(\d{3})-(vibration|pressure|volt|rotate)(?:-DEMO-\d{2})?$/.exec(e);
  return t ? { equipmentId: `EQ-${t[1]}`, sensor: t[2] } : null;
}
function md(e, t, n = {}) {
  const r = sw(e);
  if (!r) return "/equip";
  const s = { equip_id: Xr(r.equipmentId), sensor: r.sensor, alarm_id: e };
  return `/trend?${new URLSearchParams({ ...s, ...Ir(), view: "compare", ...n })}`;
}
const Wm = (e, t) => ({
  tagId: `${Xr(e)}-${{ vibration: "VIB", pressure: "PRES", volt: "VOLT", rotate: "RPM" }[t] || t}-01`,
  unit: { vibration: "μm", pressure: "kPa", volt: "V", rotate: "rpm" }[t] || ""
}), xa = (e, t, n = Ir()) => `/trend?${new URLSearchParams({ equip_id: Xr(e), sensor: t, start: n.start, end: n.end })}`;
function iw(e, t) {
  const n = e.points.filter((p) => Number.isFinite(p.value));
  if (!n.length) return { direction: "데이터 없음", text: "조회 기간에 센서 데이터가 없습니다.", maximum: null };
  const r = Math.max(1, Math.floor(n.length / 4)), s = (p) => p.reduce((y, g) => y + g.value, 0) / p.length, i = s(n.slice(0, r)), l = (s(n.slice(-r)) - i) / Math.max(Math.abs(i), 1e-3), u = l > 0.05 ? "상승" : l < -0.05 ? "하강" : "안정", c = Math.max(...n.map((p) => p.value)), d = (e.anomalyZones || []).map(([p, y]) => {
    const g = n.filter((T) => T.t >= p && T.t <= y);
    if (!g.length) return null;
    const b = Math.max(1, Math.floor(g.length / 4)), P = s(g.slice(0, b)), R = (s(g.slice(-b)) - P) / Math.max(Math.abs(P), 1e-3);
    return { start: Dl(p), end: Dl(y), direction: R > 0.05 ? "상승" : R < -0.05 ? "하강" : "안정" };
  }).filter(Boolean), f = d.length ? ` 강조 구간은 ${d.slice(0, 3).map((p) => `${p.start.replace("T", " ")}부터 ${p.end.replace("T", " ")}까지이며, 해당 구간의 측정값은 ${p.direction}에 가깝습니다`).join("; ")}.` : " 측정값이 있는 구간에서 강조할 통계적 이상은 없습니다.";
  return { direction: u, maximum: c, anomalyIntervals: d, text: `${t.start.replace("T", " ")}부터 ${t.end.replace("T", " ")}까지 ${e.label}의 전체 추이는 ${u}입니다. 최대값은 ${c.toFixed(1)}, 태그 상한 기준값은 ${e.threshold}이며, 측정값이 있는 이상 구간은 ${d.length}개입니다.${f}` };
}
const Ca = {
  overview: zI,
  master: (e) => Xo() ? Promise.resolve(XI(e)) : Tn.get(`/api/v1/equipment/${encodeURIComponent(Qn(e))}/master`),
  async equipment(e) {
    if (Xo()) {
      const t = ku(e);
      if (!t) throw new Error("현재 데이터에 없는 설비입니다. 설비를 다시 선택하세요.");
      return { ...t, equipmentId: t.equipmentKey, displayEquipmentId: t.equipmentId, sensors: t.tags.map((n) => ({ ...n, sensorId: n.tagId })) };
    }
    return rw(await Tn.get(`/api/v1/equipment/${encodeURIComponent(Qn(e))}`));
  },
  // intervalMs: 트렌드의 집계 간격(data-v3만 쓴다). 데모 자료는 서버가 정한 간격 그대로다.
  async series(e, t, n, r) {
    if (Xo()) return WI(e, t, n, r);
    if (!ui[t]) throw new Error("지원하지 않는 센서입니다.");
    const s = new Date(n.start), i = new Date(n.end);
    if (!Number.isFinite(+s) || !Number.isFinite(+i) || s >= i) throw new Error("시작 시각은 종료 시각보다 빨라야 합니다.");
    if (i - s > 31 * 864e5) throw new Error("조회 기간은 최대 31일입니다.");
    const a = await Tn.get(`/api/v1/equipment/${encodeURIComponent(Qn(e))}/sensor-series`, { sensorId: t, startAt: n.start, endAt: n.end });
    return { ...a, ...Wm(e, t), mode: "mock", analysis: iw(a, n) };
  },
  documentContent: (e) => Tn.get("/api/v1/documents/" + encodeURIComponent(e) + "/content"),
  documents: (e, t = "") => Tn.get("/api/v1/documents/search", { sensorId: e, query: t }),
  cases: (e) => Tn.post("/api/v1/failure-cases/search", { alarmId: e, limit: 10 }),
  // 공유 알람 조치(monitoring 알람). 서버가 버전·담당자 충돌을 최종 판정하고 409 VERSION_CONFLICT를 돌려준다.
  monitoringAlarms: () => Tn.get("/api/v1/alarms"),
  alarmDetail: (e) => Tn.get(`/api/v1/alarms/${encodeURIComponent(e)}`),
  setAlarmHandling: (e, t, n, r = "") => Tn.patch(`/api/v1/alarms/${encodeURIComponent(e)}/handling`, { handlingStatus: t, expectedVersion: n, actionNote: r }),
  comparison: (e, t, n) => Tn.get(`/api/v1/equipment/${encodeURIComponent(e)}/trend-comparison`, { sensorId: t, mode: n })
}, ei = /* @__PURE__ */ Yt({
  snapshot: null,
  equipment: [],
  dataSource: "",
  asOf: "",
  loaded: !1,
  refreshError: "",
  panelOpen: !1,
  reports: [],
  alarms: [],
  monitoringAlarms: [],
  sessions: [],
  session: void 0,
  // 표본은 바뀌지 않으므로 한 번만 읽는다(대시보드가 주기적으로 다시 부른다).
  async refresh() {
    if (ei.loaded) return;
    const e = await Ca.overview();
    Object.assign(ei, { snapshot: e.snapshot, equipment: e.equipment, dataSource: e.dataSource, asOf: e.asOf }), nw(ei.equipment), ei.loaded = !0;
  },
  selectContext() {
  },
  selectAlarmContext() {
  },
  markStep() {
  }
}), Ri = () => ei, aw = /* @__PURE__ */ Yt({ alarms: [], resolved: {}, status: "ready", error: null, start() {
}, stop() {
}, refresh() {
} }), ow = () => aw, lw = /* @__PURE__ */ Yt({
  status: "ready",
  error: null,
  connection: "live",
  get alarms() {
    return nn.alarms;
  },
  clearedAlarms: {},
  retainedAlarms: [],
  clearedAlarm: () => {
  },
  handling: () => ({ key: "NONE", owner: void 0, mine: !1 }),
  reportFor: () => {
  },
  dashboard: {},
  traceCache: /* @__PURE__ */ new Map(),
  hasPlant: () => !0,
  receivedAge: () => 0,
  activeCount: (e) => nn.alarms.filter((t) => t.plant === e).length,
  start: qI,
  stop: Hm,
  refresh() {
  }
}), Ti = () => lw;
function ka(e) {
  const t = Number.isInteger(e == null ? void 0 : e.status) ? e.status : 0, n = typeof (e == null ? void 0 : e.code) == "string" && /^[A-Z0-9_]+$/.test(e.code) ? e.code : "", r = n ? `오류 코드: ${n}` : "", s = (i, a, o, l) => ({ kind: i, title: a, message: o, canRetry: l, detail: r });
  return t === 401 ? s("unauthenticated", "로그인이 필요합니다.", "로그인이 만료되었습니다. 다시 로그인해 주세요.", !1) : t === 403 ? s("forbidden", "알람을 볼 권한이 없습니다.", "권한이 필요하면 관리자에게 문의해 주세요.", !1) : t === 404 ? s("disabled", "알람 연동이 켜져 있지 않습니다.", "서버에서 알람 수집 기능이 꺼져 있거나 아직 배포되지 않았습니다.", !0) : t === 503 || n === "ALARM_STORE_UNAVAILABLE" ? s("unavailable", "알람 저장소를 준비하고 있습니다.", "잠시 후 다시 시도해 주세요. 계속되면 관리자에게 알려 주세요.", !0) : !t && e ? s("network", "서버에 연결하지 못했습니다.", "네트워크 상태를 확인하고 다시 시도해 주세요.", !0) : s("unknown", "알람을 불러오지 못했습니다.", "잠시 후 다시 시도해 주세요.", !0);
}
const Yo = {
  loading: { title: "알람을 불러오는 중입니다.", message: "" },
  empty: { title: "열린 알람이 없습니다.", message: "새 알람이 발생하면 이 목록에 바로 나타납니다." },
  pending: { title: "알람 상태를 기다리는 중…", message: "선택한 플랜트의 알람 상태를 아직 받지 못했습니다." }
}, na = {
  connecting: { label: "연결 중", tone: "pending" },
  live: { label: "실시간", tone: "live" },
  reconnecting: { label: "재연결 중", tone: "pending" },
  offline: { label: "연결 끊김", tone: "offline" }
}, Xm = (e) => Object.hasOwn(na, e) ? na[e] : na.connecting, bt = (e) => `${e.plant}/${e.alarm_id}`, uw = (e) => typeof e == "string" ? e.toUpperCase() : "", Lr = (e) => typeof e == "string" ? e.trim().toUpperCase() : "";
function ci(e, { plant: t, equip_id: n, search: r } = {}) {
  const s = Lr(t), i = Lr(n), a = Lr(r);
  return e.filter((o) => {
    const l = Lr(o.plant), u = Lr(o.equip_id);
    return (!s || l === s) && (!i || u === i) && (!a || [u, `${l}_${u}`, Lr(o.tag_id), Lr(o.alarm_id)].some((c) => c.includes(a)));
  });
}
function Ym(e, t) {
  const n = e.plant || e.zoneId;
  if (t.status === "idle" || t.status === "loading") return { key: "LOADING", label: "알람 조회 중" };
  if (t.status !== "ready" || t.error || !t.hasPlant(n))
    return { key: "UNKNOWN", label: "알람 상태 확인 불가" };
  const r = ci(t.alarms, { plant: n, equip_id: e.displayEquipmentId || e.equipmentId });
  return r.length ? { key: "ACTIVE", label: `알람 ${r.length}건` } : { key: "NONE", label: "알람 미발생" };
}
function Ms(e) {
  var o;
  const t = Array.isArray(e.setpoint_breaches) ? e.setpoint_breaches : [], r = (Array.isArray(e.evidence) ? e.evidence : []).map((l) => {
    var u;
    return typeof l == "string" ? (u = /^(?:setpoint|nelson):([^:]+):/.exec(l)) == null ? void 0 : u[1] : void 0;
  }), s = [e.tag_id, ...t.map((l) => l == null ? void 0 : l.tag_id), ...r].filter((l) => typeof l == "string" && l.trim()).map((l) => l.trim());
  if (s.length) return [...new Set(s)];
  const i = e.ml_assessment, a = (i == null ? void 0 : i.status) === "OK" && ((o = i.result) == null ? void 0 : o.anomaly) === !0 ? i.result.top_sensors : null;
  return Array.isArray(a) ? [...new Set(a.map((l) => l == null ? void 0 : l.tag).filter((l) => typeof l == "string" && l.trim()).map((l) => l.trim()))] : [];
}
const hd = [
  "측정값 1개가 기준 평균에서 표준편차 3배(±3σ)를 벗어남",
  "연속 9개 측정값이 기준 평균의 같은 쪽에 머묾",
  "연속 6개 측정값이 계속 증가하거나 감소함",
  "연속 14개 측정값이 증가와 감소를 번갈아 보임",
  "최근 3개 중 2개 이상이 평균 같은 쪽의 2σ 경계를 넘음",
  "최근 5개 중 4개 이상이 평균 같은 쪽의 1σ 경계를 넘음",
  "연속 15개 측정값이 모두 평균 ±1σ 안에 머묾",
  "연속 8개 측정값이 평균 양쪽에 걸쳐 모두 ±1σ 밖에 있음"
], vd = { 1: "1분 평균이 기준 평균에서 ±3σ를 벗어남", 2: "1분 평균 9개가 연속으로 기준 평균의 한쪽에 머묾", 3: "1분 평균 6개가 연속으로 상승 또는 하강" };
function cw(e) {
  const t = String(e ?? "");
  let n = /^nelson:([^:]+):([\d,\s]+)$/.exec(t);
  if (n) {
    const r = n[2].split(",").map((s) => s.trim()).filter(Boolean);
    return `${n[1]} · ${r.map((s) => vd[s] ? `${vd[s]} (Nelson ${s}번)` : `Nelson ${s}번 규칙`).join(" / ")}`;
  }
  return n = /^setpoint:([^:]+):([^:]+):([^:]+)$/.exec(t), n && Object.hasOwn(In, n[2]) ? `${n[1]} · ${In[n[2]][0]} ${n[3] === "lower" ? "하한 미달" : "한계 초과"}` : (n = /^pca:.*:T2=([\d.]+):Q=([\d.]+)$/.exec(t), n ? `여러 센서를 함께 본 이상 패턴 (PCA T² ${Number(n[1]).toLocaleString("ko-KR")} · Q ${Number(n[2]).toLocaleString("ko-KR")})` : t);
}
const ra = (e) => String(e ?? "").replace(/\s*\([^()]*[A-Za-z][^()]*\)\s*$/, "").trim() || String(e ?? "");
function dw(e) {
  const t = Array.isArray(e.setpoint_breaches) ? e.setpoint_breaches : [], n = Array.isArray(e.evidence) ? e.evidence : [], r = [...t.map((s) => s == null ? void 0 : s.tag_id), ...n.map((s) => {
    var i;
    return (i = /^(?:setpoint|nelson):([^:]+):/.exec(String(s))) == null ? void 0 : i[1];
  })];
  return Math.max(new Set(r.filter(Boolean).map((s) => String(s).trim())).size, 1);
}
const Ru = (e) => Array.isArray(e == null ? void 0 : e.evidence) ? e.evidence.map(cw) : [];
function Zm(e) {
  return es(e) ? es(e) : Number.isInteger(e.priority_score) ? Ru(e)[0] || "AE 이상 탐지" : Number.isInteger(e.rule) && e.rule >= 1 && e.rule <= hd.length ? hd[e.rule - 1] : "";
}
const gd = { hi: "높음", lo: "낮음" }, fw = (e) => Object.hasOwn(gd, e) ? gd[e] : "", _o = (e) => Number.isInteger(e) && e >= 1 && e <= 8 ? `규칙 ${e}` : "", Jm = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Seoul",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23"
});
function xs(e) {
  if (!e) return "";
  const t = new Date(e);
  if (Number.isNaN(t.getTime())) return "";
  const n = Object.fromEntries(Jm.formatToParts(t).map(({ type: r, value: s }) => [r, s]));
  return `${n.month}-${n.day} ${n.hour}:${n.minute}`;
}
const pw = new Intl.DateTimeFormat("en-GB", { ...Jm.resolvedOptions(), year: "numeric", hourCycle: "h23" });
function mw(e) {
  const t = new Date(e ?? "");
  if (!e || Number.isNaN(t.getTime())) return null;
  const n = Object.fromEntries(pw.formatToParts(t).map(({ type: r, value: s }) => [r, s]));
  return { time: `${n.hour}:${n.minute}`, date: `${n.year}-${n.month}-${n.day}` };
}
const hw = (e) => Number.isInteger(e) && e >= 0 && e <= 100;
function sr(e) {
  return hw(e.matrix_score) ? { value: e.matrix_score, isNew: !0 } : Number.isInteger(e.priority_score) ? { value: e.priority_score, isNew: !1 } : null;
}
function Qm(e, t) {
  const n = sr(e), r = sr(t);
  return !n || !r ? !n - !r : r.isNew - n.isNew || r.value - n.value;
}
const eh = (e) => e.some((t) => {
  var n;
  return (n = sr(t)) == null ? void 0 : n.isNew;
}) && e.some((t) => {
  var n;
  return ((n = sr(t)) == null ? void 0 : n.isNew) === !1;
}), th = /* @__PURE__ */ new Map([["HIGH", "High"], ["MEDIUM", "Medium"], ["LOW", "Low"]]), Bl = (e) => th.get(e.priority) ?? "미분류", yd = (e) => !th.has(e.priority), nh = /* @__PURE__ */ new Map([[3, "상"], [2, "중"], [1, "하"]]), vw = (e) => nh.get(e.severity) ?? "", gw = /^(?:(?:대응\s*)?여유\s*시간|트립까지 남은 시간|분 평균 상승 위협 없음$|트립 쪽으로 오르는 추세 없음$)/, yw = (e) => typeof e == "string" ? e.split(/\s+·\s+/).map((t) => t.trim()).filter((t) => t && !gw.test(t)) : [], es = (e) => yw(e.reason).join(" · ").replace(/(^|·\s*)S([123])(?=\s*·|$)/g, (t, n, r) => `${n}심각도 ${nh.get(Number(r))}`), In = { soft: ["경고", 1], alarm: ["경보", 2], trip: ["정지", 3] };
function Tu(e) {
  const t = (Array.isArray(e.setpoint_breaches) ? e.setpoint_breaches : []).filter((n) => (n == null ? void 0 : n.tag_id) && In[n.level]);
  return t.find((n) => n.tag_id === e.breach_tag) ?? [...t].sort((n, r) => In[r.level][1] - In[n.level][1])[0];
}
const bw = { 1: "평소 범위를 벗어남", 2: "평소보다 한쪽으로 치우침", 3: "연속 상승 또는 하강" };
function rh(e, t, { plain: n = !1 } = {}) {
  var d, f, p, y, g;
  const r = (b) => String(b ?? "").trim().toLowerCase() === String(t).toLowerCase(), s = Array.isArray(e.evidence) ? e.evidence.map(String) : [], i = s.map((b) => /^setpoint:([^:]+):([^:]+):([^:]+)$/.exec(b)).filter(Boolean).map(([, b, P, I]) => ({ tag_id: b, level: P, direction: I })), a = [...Array.isArray(e.setpoint_breaches) ? e.setpoint_breaches : [], ...i].filter((b) => b && r(b.tag_id) && Object.hasOwn(In, b.level)).sort((b, P) => In[P.level][1] - In[b.level][1])[0], o = [...new Set(s.map((b) => /^nelson:([^:]+):([\d,\s]+)$/.exec(b)).filter((b) => b && r(b[1])).flatMap((b) => b[2].split(",").map((P) => P.trim()).filter(Boolean)))].sort(), l = (a == null ? void 0 : a.direction) === "lower", u = n ? l ? "기준보다 낮음" : "기준보다 높음" : l ? "하한 미달" : "한계 초과", c = [
    a && `${In[a.level][0]} ${u}`,
    o.length && (n ? [...new Set(o.map((b) => bw[b] || "평소와 다른 패턴"))].join(" · ") : `Nelson ${o.join("·")}번`)
  ].filter(Boolean);
  if (c.length) return c.join(" · ");
  if (n) {
    const b = e.ml_assessment;
    return (b == null ? void 0 : b.status) === "OK" && ((d = b.result) == null ? void 0 : d.anomaly) === !0 && ((f = b.result.top_sensors) != null && f.some((P) => r(P == null ? void 0 : P.tag))) ? "설비 전체 패턴 변화에 기여" : "";
  }
  return r(e.tag_id) ? _o(e.rule) || (s.some((b) => b.startsWith("pca:")) ? "PCA 이상 패턴" : "") : (g = (y = (p = e.ml_assessment) == null ? void 0 : p.result) == null ? void 0 : y.top_sensors) != null && g.some((b) => r(b == null ? void 0 : b.tag)) ? "PCA 기여 센서" : "";
}
function _w(e) {
  const t = Tu(e);
  if (t) return { tag: t.tag_id, text: `${In[t.level][0]} ${t.direction === "lower" ? "하한 미달" : "한계 초과"}` };
  const n = Array.isArray(e.evidence) ? e.evidence : [];
  if (!vw(e) && es(e)) return { tag: "", text: es(e) };
  const r = n.map((o) => {
    var l;
    return (l = /^nelson:([^:]+):/.exec(o)) == null ? void 0 : l[1];
  }).find(Boolean);
  if (r) return { tag: r, text: "Nelson 이상 패턴" };
  if (n.some((o) => String(o).startsWith("pca:"))) return { tag: "", text: "PCA 이상 패턴" };
  const s = es(e) || (n.length ? Zm(e) : ""), [i, ...a] = s.split(" · ");
  return a.length && Ms(e).includes(i) ? { tag: i, text: a.join(" · ") } : { tag: "", text: s };
}
function Iw(e) {
  const { tag: t, text: n } = _w(e);
  return [t, n].filter(Boolean).join(" ");
}
function ww(e) {
  const t = e ? e.split(" | ") : [];
  return t.every((n, r) => n.startsWith(`${r + 1}. `)) ? t.map((n, r) => n.slice(`${r + 1}. `.length)) : [e];
}
function sh(e) {
  var c, d;
  const t = (f) => typeof f == "string" ? fn(f.trim()) : "", n = !e.summary_status || e.summary_status === "DONE", r = e.cause, s = n ? t(r == null ? void 0 : r.summary) || t(e.summary) : "", i = n ? t(r == null ? void 0 : r.detail) || t(r) : "", a = Tu(e), o = Array.isArray(e.evidence) ? e.evidence.filter((f) => typeof f == "string") : [], l = new Set(o.flatMap((f) => {
    var p;
    return ((p = /^nelson:[^:]+:([\d,\s]+)$/.exec(f)) == null ? void 0 : p[1].split(",").map((y) => y.trim()).filter(Boolean)) || [];
  }));
  _o(e.rule) && l.add(String(e.rule));
  const u = o.some((f) => f.startsWith("pca:")) || ((c = e.ml_assessment) == null ? void 0 : c.status) === "OK" && ((d = e.ml_assessment.result) == null ? void 0 : d.anomaly) === !0;
  return {
    title: n ? t(r == null ? void 0 : r.title) : "",
    summary: s,
    summaryItems: ww(s),
    detail: i === s ? "" : i,
    suspectedCause: n ? t(r == null ? void 0 : r.suspected_cause) : "",
    recommendation: n ? t(r == null ? void 0 : r.recommendation) : "",
    limit: a ? `${In[a.level][0]} ${a.direction === "lower" ? "하한 미달" : "상한 초과"}` : "",
    methods: [
      ...a || o.some((f) => f.startsWith("setpoint:")) ? ["Setpoint"] : [],
      ...[...l].sort((f, p) => Number(f) - Number(p)).map((f) => `Nelson Rule ${f}`),
      ...u ? ["PCA T²", "PCA Q"] : []
    ]
  };
}
function Sw(e) {
  const { title: t, suspectedCause: n } = sh(e), r = (n || "").split(new RegExp("(?<=[.。])\\s+"))[0], s = [t, r && `추정 원인: ${r}`].filter(Boolean).join(`
`);
  if (s) return s;
  const [i, ...a] = Ru(e);
  return i ? `${i}${a.length ? ` 외 ${a.length}건` : ""}` : "";
}
function Nl(e) {
  const t = sh(e);
  return t.summary ? t.summaryItems.join(" · ") : Tu(e) ? Iw(e) : Ru(e).find(Boolean) || es(e) || (_o(e.rule) ? Zm(e) : "") || "탐지 사유를 아직 받지 못했습니다.";
}
const bd = [
  { key: "high", label: "우선순위 높은 순" },
  { key: "low", label: "우선순위 낮은 순" },
  { key: "latest", label: "최신순" },
  { key: "oldest", label: "오래된 순" }
];
function Pw(e, t = "high") {
  const n = [...e].sort(Qm), r = (a) => [...a.filter((o) => !yd(o)), ...a.filter(yd)];
  if (t === "high") return r(n);
  if (t === "low") return r(n.reverse());
  const s = (a) => {
    const o = Date.parse(a.occurred_at);
    return Number.isFinite(o) ? o : null;
  }, i = t === "oldest" ? 1 : -1;
  return n.sort((a, o) => {
    const l = s(a), u = s(o);
    return l === null || u === null ? (l === null) - (u === null) : i * (l - u);
  });
}
const _d = (e) => String(e ?? "").trim().toLowerCase(), bs = (e, t) => `${_d(e)}/${_d(t)}`, Zo = (e) => {
  const t = new Date(e).getTime();
  return Number.isFinite(t) ? t : null;
};
function xw(e, t, n) {
  const r = /* @__PURE__ */ new Map();
  for (const s of n ? t : []) {
    const i = bs(s.plant, s.equip_id);
    r.has(i) || r.set(i, []), r.get(i).push(s);
  }
  return e.map((s) => {
    const i = (r.get(bs(s.plant, s.equipmentId)) || []).slice().sort((l, u) => (Zo(l.occurred_at) ?? 0) - (Zo(u.occurred_at) ?? 0)), a = (s.tags || []).filter((l) => l.value == null).length, o = i.length ? "ALARM" : a ? "MISSING" : "CLEAR";
    return { eq: s, open: i, missing: a, state: o, oldestAt: i.length ? Zo(i[0].occurred_at) : null, latest: i[i.length - 1] || null };
  });
}
function Cw(e, t) {
  const n = Array.from(t, (i) => ({ key: i, side: "", utility: !0 })), r = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  for (let i = 0; i < n.length; i++) {
    const { key: a, side: o, utility: l } = n[i], u = JSON.stringify([a, o, l]);
    if (!r.has(u)) {
      r.add(u);
      for (const [c, [d, f, p, y]] of ((e == null ? void 0 : e.edges) ?? []).entries()) {
        if (d !== a || a === "HX" && o && p !== o) continue;
        const g = y === "process";
        !g && !l || (s.add(c), n.push({ key: f, side: f === "HX" ? p : "", utility: !g }));
      }
    }
  }
  return s;
}
const ih = ["HIGH", "MEDIUM", "LOW"], Aa = (e) => ih.includes(e == null ? void 0 : e.priority), kw = (e) => [...e].sort((t, n) => !Aa(t.alarm) - !Aa(n.alarm)), Aw = (e, t) => Aa(e) ? String((t == null ? void 0 : t.value) ?? "—") : "00", Rw = (e) => `+${Math.min(e, 99)}`, Tw = { HIGH: "경보", MEDIUM: "중간", LOW: "낮음" };
function Ew(e) {
  if (!(e != null && e.length)) return;
  const t = ih.find((n) => e.some((r) => r.priority === n));
  return t ? Tw[t] : "미분류";
}
const ah = [
  { key: "NONE", label: "미확인" },
  { key: "PROGRESS", label: "조치 중" },
  { key: "DONE", label: "보고서 완료" },
  { key: "IGNORED", label: "무시" }
], Fl = (e) => {
  var t;
  return ((t = ah.find((n) => n.key === e)) == null ? void 0 : t.label) ?? "";
};
function Mw(e, t) {
  return t.status === "CLEARED" && e === "PROGRESS" ? "센서 해소 · 조치 중" : e === "NONE" && t.status !== "CLEARED" && t.recovery_pending === !0 ? "해소중" : Fl(e);
}
function Ow(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.alarmId) continue;
    const r = t.get(n.alarmId);
    (!r || String(n.updatedAt) > String(r.updatedAt)) && t.set(n.alarmId, n);
  }
  return t;
}
function $w(e) {
  return e ? e.reopened || e.status !== "SAVED" ? "PROGRESS" : e.kind === "ignore" ? "IGNORED" : "DONE" : "NONE";
}
const Dw = (e) => e != null && e.alarmSnapshot ? Qr(e.alarmSnapshot) : null, Id = 15 * 6e4, qw = 4, wd = (e, t) => String(e ?? "").trim().toLowerCase() === String(t ?? "").trim().toLowerCase(), sa = (e, t) => t.find((n) => wd(n.plant, e.plant) && [n.displayEquipmentId, n.equipmentId].some((r) => r && wd(r, e.equip_id)));
function Bw(e, t = []) {
  const n = e.flatMap(Ms);
  return [...new Set(n.map((r) => {
    var s;
    return (s = _i([r], t)) == null ? void 0 : s.sensorId;
  }).filter(Boolean))];
}
function Nw(e) {
  const t = Date.parse(e.occurred_at);
  return Number.isFinite(t) ? { start: is(t - Id), end: is(t + Id) } : null;
}
const oh = {
  vibration: /진동|vibration/i,
  pressure: /압력|pressure/i,
  temperature: /온도|temp/i,
  current: /전류|current/i,
  flow: /유량|flow/i,
  speed: /회전\s*속도|회전수|speed|rpm/i,
  volt: /전압|voltage/i
};
function Fw(e, t) {
  var n, r;
  return !!((r = oh[t]) != null && r.test([e == null ? void 0 : e.label, (n = e == null ? void 0 : e.metadata) == null ? void 0 : n.signal, e == null ? void 0 : e.sensorId].filter(Boolean).join(" ")));
}
function lh(e, t, n) {
  if (!Object.hasOwn(oh, n)) return !0;
  const r = sa(e, t);
  return Ms(e).some((s) => {
    var i;
    return Fw(
      ((i = r == null ? void 0 : r.sensors) == null ? void 0 : i.find((a) => a.sensorId.toLowerCase() === s.toLowerCase())) || { sensorId: s },
      n
    );
  });
}
function uh(e, t) {
  const n = t[0];
  if (!n) return `${e}에 표시된 알람이 없습니다.`;
  const r = sr(n);
  return `${e}에 ${t.length}건이 표시되어 있습니다. 목록 첫 항목은 ${String(n.plant).toUpperCase()} ${n.equip_id}${r ? ` (${r.value}점)` : ""}입니다.`;
}
const Jo = 7, Lw = async () => BI();
function Sd(e) {
  const t = (r) => "P-" + e + r, n = (r, s) => r + "-" + e + s;
  return [
    ["원료 처리 (직렬 1단 → 2단)", [t("01"), t("01") + "-S2", "MX", "HX", "HT", "RX"], "main"],
    ["반응 유출 · 분리 · 이송", ["RX", "HX", "SP", "FR", t("02")], "main"],
    ["분별탑 환류", ["FR", t("03"), "FR"], "recycle"],
    ["순환 수소", ["SP", n("C", "01"), "MX"], "utility"],
    ["보충 수소", [n("C", "02"), "MX"], "utility"],
    ["보충 수소 → 순환 압축기", [n("C", "02"), n("C", "01")], "utility"],
    ["가열로 연소 공기", [n("F", "01"), "HT"], "utility"],
    ["순환 수소 압축기 축 구동", [n("M", "01"), n("GB", "01"), n("C", "01")], "shaft"],
    ["보충 수소 압축기 축 구동", [n("M", "02"), n("C", "02")], "shaft"]
  ];
}
const ps = [
  { id: "CDU", name: "상압증류", icon: "tower", paths: [
    ["원유 처리", ["P-8101A", "DS", "HX", "HT", "AT"], "main", { "P-8101A": ["P-8101B"] }],
    ["제품 이송", ["AT", "P-8401A"], "main"],
    ["탑저 이송", ["AT", "P-8303A"], "main"],
    ["탑정 환류", ["AT", "DR", "P-8302A", "AT"], "recycle"],
    ["중간 환류", ["AT", "P-8301A", "HX", "AT"], "recycle"],
    ["탈염 세정수", ["P-8102A", "DS"], "utility"],
    ["가열로 연소 공기", ["F-8201", "HT"], "utility"]
  ] },
  { id: "RFCC", name: "잔사유 유동접촉분해", icon: "vessel", paths: [
    ["반응 · 회수", ["P-1101A", "RX", "FR", "C-1401", "GR"], "main", { "P-1101A": ["P-1101B"] }],
    ["LPG 이송", ["GR", "P-1501A"], "main"],
    ["가솔린 이송", ["GR", "P-1502A"], "main"],
    ...["P-1301A", "P-1302A", "P-1303A"].map((e) => [e + " 순환", ["FR", e, "FR"], "recycle"]),
    ...["P-1402A", "P-1403A"].map((e) => [e + " 순환", ["GR", e, "GR"], "recycle"]),
    ["촉매 순환 (반응기 ↔ 재생기)", ["RX", "REG", "RX"], "utility"],
    ["재생 공기", ["B-1201", "REG"], "utility"],
    ["주 공기 블로워 축 구동", ["E-1202", "B-1201"], "shaft"],
    ["습가스 압축기 축 구동", ["T-1401", "C-1401"], "shaft"]
  ] },
  { id: "HOU", name: "수첨분해", icon: "heater", paths: [
    ["원료 공급 (직렬 1단 → 2단)", ["FEED", "P-2101", "P-2101-S2", "MIX", "HX", "FURN"], "main"],
    ["분해 · 분리", ["FURN", "REACT", "HX", "SEP", "STRIP"], "main"],
    ["제품 분별", ["STRIP", "FRAC", "PRODUCT"], "main"],
    ["분별탑 환류", ["FRAC", "P-2601", "FRAC"], "recycle"],
    ["미전환유 순환", ["FRAC", "P-2701", "MIX"], "recycle"],
    ["보충 수소", ["H2", "C-2201", "MIX"], "utility"],
    ["보충 수소 → 순환 압축기", ["C-2201", "C-2301"], "utility"],
    ["순환 수소", ["SEP", "C-2301", "MIX"], "utility"],
    ["퍼지 가스", ["SEP", "PURGE"], "utility"],
    ["스트리퍼 가스", ["STRIP", "GAS"], "utility"],
    ["가열로 연소 공기", ["AIRC", "FN-2401", "FURN"], "utility"],
    ["윤활유 (압축기)", ["LUBE", "P-2501", "C-2301"], "utility"],
    ["윤활유 (기어박스)", ["P-2501", "GB-2301"], "utility"],
    ["보충 수소 압축기 축 구동", ["M-2201", "C-2201"], "shaft"],
    ["순환 수소 압축기 축 구동", ["M-2301", "GB-2301", "C-2301"], "shaft"]
  ] },
  { id: "RHDS", name: "상압잔사유 수첨탈황", icon: "exchanger", paths: Sd("31") },
  { id: "VRDS", name: "감압잔사유 수첨탈황", icon: "box", paths: Sd("41") }
], Vw = {
  FEED: "중질유 원료",
  MIX: "원료·수소 혼합기",
  FURN: "원료 가열로",
  REACT: "수첨분해 반응기",
  SEP: "고압 분리기",
  STRIP: "제품 스트리퍼",
  FRAC: "제품 분별탑",
  PRODUCT: "분별 제품",
  "P-1101A": "원료 공급 펌프",
  "P-1101B": "원료 공급 펌프 B",
  "C-1401": "습성가스 압축기",
  "P-1501A": "LPG 이송 펌프",
  "P-1502A": "가솔린 이송 펌프",
  "P-1301A": "슬러리 순환 펌프",
  "P-1302A": "LCO 순환 펌프",
  "P-1303A": "탑정 환류 펌프",
  "P-1402A": "흡수유 펌프",
  "P-1403A": "가스 회수 환류 펌프"
}, ch = "dashboard.plant";
function Uw(e) {
  try {
    const t = localStorage.getItem(ch);
    return e.includes(t) ? t : "";
  } catch {
    return "";
  }
}
function Gw(e) {
  try {
    localStorage.setItem(ch, e);
  } catch (t) {
    console.warn("[dashboard] plant save failed", { error_type: t.name });
  }
}
function Hw(e, t) {
  const n = (s) => String(s.plant ?? "").toUpperCase(), r = e.filter((s) => t.includes(n(s))).sort((s, i) => Qm(s, i) || t.indexOf(n(s)) - t.indexOf(n(i)))[0];
  return r ? n(r) : "";
}
const dh = (e, t) => {
  var n, r;
  return (r = t ?? ((n = globalThis.window) == null ? void 0 : n.refineryModel)) == null ? void 0 : r[String(e || "").toUpperCase()];
}, Pd = (e) => ({
  [`UG-${e}-03`]: ["RX", "SP"],
  // 수첨탈황 반응: 반응기 → 고압 분리(혼합기는 두지 않고 앞뒤 배관만 보인다)
  [`UG-${e}-04`]: ["HX", "HT"],
  // 반응 가열: 원료·반응 유출물 열교환 → 가열로
  [`UG-${e}-06`]: ["FR"]
  // 생성물 분별: 분별탑
}), jw = {
  "UG-RFCC-02": ["RX", "REG"],
  "UG-RFCC-03": ["FR"],
  "UG-RFCC-04": ["GR"],
  "UG-CDU-01": ["DS"],
  "UG-CDU-02": ["HX", "HT"],
  "UG-CDU-03": ["AT", "DR"],
  ...Pd("RHDS"),
  ...Pd("VRDS"),
  "UG-HOU-01": ["FEED"],
  "UG-HOU-02": ["H2"],
  "UG-HOU-03": ["HX", "FURN", "REACT", "AIRC"],
  "UG-HOU-04": ["SEP", "LUBE", "PURGE"],
  "UG-HOU-05": ["STRIP", "FRAC", "PRODUCT", "GAS"]
}, Eu = (e, t) => {
  var n;
  return ((n = dh(e, t)) == null ? void 0 : n.unit_groups) ?? [];
};
function zw(e, t, n) {
  var a, o;
  const r = (o = (a = dh(e, n)) == null ? void 0 : a.nodes) == null ? void 0 : o[t];
  if (!(r != null && r.unit_group_id)) return null;
  const s = Eu(e, n).find((l) => l.id === r.unit_group_id), i = s == null ? void 0 : s.units.find((l) => l.id === r.unit_id);
  return { unitGroupId: r.unit_group_id, unitGroup: (s == null ? void 0 : s.name) ?? "", unitId: r.unit_id ?? "", unit: (i == null ? void 0 : i.name) ?? "" };
}
const Kw = ["width", "height"], Ww = ["d"], _t = {
  __name: "Icon",
  props: { name: String, size: { type: Number, default: 20 } },
  setup(e) {
    const t = {
      menu: "M3 6h18 M3 12h18 M3 18h18",
      plant: "M3 21V9l6 4V8l6 4 1-9h3l2 18H3z M7 17h1 M12 17h1 M17 17h1",
      cube: "M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10",
      shield: "M12 2l8 4v6c0 4-3 7-8 10-5-3-8-6-8-10V6z M8 12l3 3 5-6",
      dashboard: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
      equipment: "M4 21V5l8-3 8 3v16 M2 21h20 M8 8h1 M15 8h1 M8 12h1 M15 12h1 M10 21v-5h4v5",
      trend: "M3 3v18h18 M6 15l4-5 4 3 6-8",
      report: "M14 2H5v20h14V7z M14 2v6h5 M8 12h8 M8 16h6",
      spark: "M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z",
      arrow: "M5 12h14 M13 6l6 6-6 6",
      close: "M6 6l12 12 M18 6L6 18",
      search: "M21 21l-5-5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
      plus: "M12 5v14 M5 12h14",
      clock: "M12 8v4l3 2 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
      lock: "M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4",
      chevron: "M9 5l7 7-7 7",
      info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 11v6 M12 7h.01",
      send: "M12 20V4 M5 11l7-7 7 7",
      logout: "M9 4H4v16h5 M10 12h11 M17 8l4 4-4 4",
      alert: "M12 3L2 21h20z M12 9v5 M12 17v1",
      check: "M5 12l4 4L19 6",
      download: "M12 3v12 M7 10l5 5 5-5 M4 17v4h16v-4",
      settings: "M12.2 2h-.4a2 2 0 0 0-2 2v.2a2 2 0 0 1-1 1.7l-.4.3a2 2 0 0 1-2 0l-.2-.1a2 2 0 0 0-2.7.7l-.2.4a2 2 0 0 0 .7 2.7l.2.1a2 2 0 0 1 1 1.7v.5a2 2 0 0 1-1 1.8l-.2.1a2 2 0 0 0-.7 2.7l.2.4a2 2 0 0 0 2.7.7l.2-.1a2 2 0 0 1 2 0l.4.3a2 2 0 0 1 1 1.7v.2a2 2 0 0 0 2 2h.4a2 2 0 0 0 2-2v-.2a2 2 0 0 1 1-1.7l.4-.3a2 2 0 0 1 2 0l.2.1a2 2 0 0 0 2.7-.7l.2-.4a2 2 0 0 0-.7-2.7l-.2-.1a2 2 0 0 1-1-1.8v-.5a2 2 0 0 1 1-1.7l.2-.1a2 2 0 0 0 .7-2.7l-.2-.4a2 2 0 0 0-2.7-.7l-.2.1a2 2 0 0 1-2 0l-.4-.3a2 2 0 0 1-1-1.7V4a2 2 0 0 0-2-2z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
      book: "M12 5C8 2 4 3 2 4v16c4-2 7-1 10 1 3-2 6-3 10-1V4c-2-1-6-2-10 1z M12 5v16",
      swap: "M3.75 7.5h15 M15 3.75l3.75 3.75L15 11.25 M20.25 16.5h-15 M9 12.75L5.25 16.5 9 20.25",
      sun: "M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4",
      moon: "M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"
    };
    return (n, r) => (v(), S("svg", {
      width: e.size,
      height: e.size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.7",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    }, [
      m("path", {
        d: t[e.name] || t.spark
      }, null, 8, Ww)
    ], 8, Kw));
  }
}, Ft = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [r, s] of t)
    n[r] = s;
  return n;
}, Xw = { class: "trace-panel" }, Yw = {
  key: 0,
  class: "trace-tags"
}, Zw = { class: "trace-picker" }, Jw = ["disabled"], Qw = ["disabled"], eS = { key: 1 }, tS = {
  key: 2,
  class: "trace-reason"
}, nS = { class: "trace-actions" }, rS = { key: 1 }, sS = {
  key: 0,
  class: "trace-unit"
}, iS = { class: "trace-field" }, aS = ["aria-label"], oS = ["width"], lS = ["id"], uS = ["d", "fill"], cS = ["d"], dS = { key: 1 }, Ks = 15 * 6e4, fS = {
  __name: "AlarmTrace",
  props: { alarm: Object, equipment: Object, dataset: String },
  setup(e) {
    const t = e, n = Sr(), r = x(() => Ms(t.alarm)), s = x(() => r.value.length > 0 && !Ms({ ...t.alarm, ml_assessment: null }).length), i = x(() => r.value.map((q) => {
      var K, Y;
      return (Y = _i([q], (K = t.equipment) == null ? void 0 : K.tags)) == null ? void 0 : Y.tagId;
    }).filter(Boolean)), a = /* @__PURE__ */ F([]), o = /* @__PURE__ */ F(""), { traceCache: l } = Ti(), u = x(() => Date.parse(t.alarm.occurred_at)), c = x(() => Number.isFinite(u.value) ? {
      start: is(u.value - Ks),
      end: is(u.value + Ks)
    } : null), d = (q) => q && c.value && i.value.includes(q.tag.tagId) ? xa(q.equipmentKey, q.tag.tagId, c.value) : null, f = x(() => a.value.length > 1), p = /* @__PURE__ */ F("");
    Ae(() => t.alarm.alarm_id, () => {
      p.value = "";
    });
    const y = x(() => {
      const q = new Set(a.value.map((K) => K.sensor.tag.tagId.toLowerCase()));
      return a.value.length ? r.value.filter((K) => !q.has(K.toLowerCase())) : [];
    }), g = x(() => {
      const K = Date.parse(t.alarm.last_hit_at) - u.value;
      return !Number.isFinite(K) || K <= 0 ? null : {
        width: Math.min(K / Ks, 1) * 300,
        label: `이상 감지 구간 ${xs(t.alarm.occurred_at)} ~ ${xs(t.alarm.last_hit_at)} KST`
      };
    });
    Ae([
      () => t.alarm.plant,
      () => t.alarm.equip_id,
      () => {
        var q;
        return (q = t.equipment) == null ? void 0 : q.equipmentKey;
      },
      () => t.dataset,
      () => JSON.stringify(i.value),
      () => JSON.stringify(r.value),
      u
    ], async (q, K, Y) => {
      var de;
      let ie = !0;
      Y(() => {
        ie = !1;
      });
      const ae = JSON.stringify([t.alarm.plant, t.alarm.equip_id, (de = t.equipment) == null ? void 0 : de.equipmentKey, t.dataset, r.value, u.value]), k = l.get(ae);
      if (a.value = (k == null ? void 0 : k.rows) ?? [], o.value = "", !r.value.length) {
        o.value = "이 알람에 개별 센서 태그 근거가 없습니다.";
        return;
      }
      const D = c.value;
      if (!D) {
        o.value = "알람 발생 시각을 확인할 수 없습니다.";
        return;
      }
      const E = u.value - Ks;
      k || (o.value = "센서 태그 확인 중");
      let X;
      try {
        X = await jI(t.alarm, t.equipment, r.value);
      } catch {
        ie && (o.value = "설비 센서 자료를 불러오지 못했습니다.");
        return;
      }
      if (!ie) return;
      if (!X.length) {
        a.value = [], o.value = `센서 카탈로그에서 ${t.alarm.equip_id}의 알람 태그(${r.value.join(", ")})를 찾지 못했습니다.`;
        return;
      }
      o.value = "", k || (a.value = X.map((Be) => ({ sensor: Be, samples: [], message: "측정값 조회 중" })));
      const _e = await Promise.all(X.map(async (Be, Ie) => {
        let Pe;
        try {
          const Me = (await Es.series({
            equipment_key: Be.equipmentKey,
            tag_id: Be.tag.tagId,
            start_at: D.start,
            end_at: D.end,
            aggregation: "time_bucket",
            max_points: 120
          })).points.map((ke) => ({ x: (ke.timestamp - E) / (2 * Ks), y: ke.mean }));
          Pe = { sensor: Be, samples: Me, message: Me.some((ke) => Number.isFinite(ke.y)) ? "" : "해당 시간대의 측정값이 없습니다." };
        } catch {
          Pe = { sensor: Be, samples: [], message: "측정값을 불러오지 못했습니다." };
        }
        return ie && (!Pe.message || !k) && (a.value = a.value.map((Ne, Me) => Me === Ie ? Pe : Ne)), Pe;
      }));
      ie && _e.every((Be) => !Be.message) && (a.value = _e, l.set(ae, { rows: _e }), l.size > 50 && l.delete(l.keys().next().value));
    }, { immediate: !0 });
    function b(q) {
      const K = q.map((X) => X.y).filter(Number.isFinite);
      let Y = [0, 1];
      if (K.length) {
        const X = Math.min(...K), _e = Math.max(...K), de = (_e - X || Math.abs(X) * 0.01 || 1) * 0.12;
        Y = [X - de, _e + de];
        const Be = Math.max(Math.abs(X), Math.abs(_e)) >= 1e3 ? 0.4 : 4e-3;
        Y[1] - Y[0] < Be && (Y = [(X + _e - Be) / 2, (X + _e + Be) / 2]);
      }
      const ie = [[]];
      for (const X of q) {
        if (!Number.isFinite(X.y)) {
          ie.at(-1).length && ie.push([]);
          continue;
        }
        ie.at(-1).push([(X.x * 600).toFixed(2), (100 - 100 * (X.y - Y[0]) / (Y[1] - Y[0])).toFixed(2)]);
      }
      const ae = ie.filter((X) => X.length), k = ae.map((X) => "M" + X.map((_e) => _e.join(" ")).join(" L")).join(" "), D = ae.map((X) => `M${X[0][0]} 100 L${X.map((_e) => _e.join(" ")).join(" L")} L${X.at(-1)[0]} 100Z`).join(" "), E = ae.length ? { left: ae.at(-1).at(-1)[0] / 6 + "%", top: ae.at(-1).at(-1)[1] + "%" } : null;
      return { bounds: Y, line: k, area: D, end: E };
    }
    const P = x(() => (a.value.length ? a.value : [{ sensor: null, samples: [], message: o.value }]).map((q) => {
      var Y, ie;
      const K = ((Y = q.sensor) == null ? void 0 : Y.tag.tagId) || r.value[0] || t.alarm.equip_id;
      return { ...q, ...b(q.samples), tagId: K, unit: ((ie = q.sensor) == null ? void 0 : ie.tag.unit) || "", detection: rh(t.alarm, K), trend: d(q.sensor) };
    })), I = (q, [K, Y]) => {
      const ie = Math.max(Math.abs(K), Math.abs(Y)) >= 1e3 ? 1 : 3, ae = Math.min(ie, Math.max(0, Math.ceil(-Math.log10((Y - K) / 2 || 1))));
      return q.toLocaleString("ko-KR", { minimumFractionDigits: ae, maximumFractionDigits: ae });
    }, R = x(() => P.value.find((q) => q.tagId === p.value) || P.value[0]), T = x(() => P.value.indexOf(R.value));
    function U(q) {
      const K = P.value[T.value + q];
      K && (p.value = K.tagId);
    }
    const J = x(() => f.value ? "" : [_o(t.alarm.rule), fw(t.alarm.direction)].filter(Boolean).join(" · ") || (s.value ? "PCA 기여 센서" : "")), O = /* @__PURE__ */ new Set(["여유시간 추정 불가", "분 평균 상승 위협 없음"]), M = x(() => es(t.alarm).split(" · ").filter((q) => q && !O.has(q))), z = /* @__PURE__ */ F(!1);
    return Ae(() => t.alarm.alarm_id, () => {
      z.value = !1;
    }), (q, K) => (v(), S("section", Xw, [
      m("header", null, [
        m("div", null, [
          f.value ? (v(), S("div", Yw, [
            m("div", Zw, [
              m("button", {
                type: "button",
                class: "trace-step",
                "aria-label": "이전 태그",
                disabled: T.value === 0,
                onClick: K[0] || (K[0] = (Y) => U(-1))
              }, [
                oe(_t, {
                  name: "chevron",
                  size: 15,
                  class: "prev"
                })
              ], 8, Jw),
              oe(h(Kt), {
                "model-value": R.value.tagId,
                "aria-label": `알람 태그 선택 (${P.value.length}개)`,
                options: P.value.map((Y) => ({ value: Y.tagId, label: [Y.tagId, Y.detection].filter(Boolean).join(" · ") })),
                "onUpdate:modelValue": K[1] || (K[1] = (Y) => p.value = Y)
              }, null, 8, ["model-value", "aria-label", "options"]),
              m("button", {
                type: "button",
                class: "trace-step",
                "aria-label": "다음 태그",
                disabled: T.value === P.value.length - 1,
                onClick: K[2] || (K[2] = (Y) => U(1))
              }, [
                oe(_t, {
                  name: "chevron",
                  size: 15
                })
              ], 8, Qw)
            ])
          ])) : (v(), S("h2", eS, $(R.value.tagId), 1)),
          y.value.length ? (v(), S("p", tS, "센서 자료가 없는 태그: " + $(y.value.join(", ")), 1)) : fe("", !0)
        ]),
        m("div", nS, [
          M.value.length ? (v(), ye(h(y_), {
            key: 0,
            "delay-duration": 120
          }, {
            default: re(() => [
              oe(h(I_), {
                open: z.value,
                "onUpdate:open": K[4] || (K[4] = (Y) => z.value = Y),
                "disable-closing-trigger": ""
              }, {
                default: re(() => [
                  oe(h(T_), { "as-child": "" }, {
                    default: re(() => [
                      m("button", {
                        type: "button",
                        class: "trace-summary",
                        onClick: K[3] || (K[3] = (Y) => z.value = !0)
                      }, [
                        oe(_t, {
                          name: "info",
                          size: 13,
                          "aria-hidden": "true"
                        }),
                        K[5] || (K[5] = qe("요약 보기", -1))
                      ])
                    ]),
                    _: 1
                  }),
                  oe(h(A_), null, {
                    default: re(() => [
                      oe(h(C_), {
                        class: "trace-tip",
                        side: "bottom",
                        align: "end",
                        "side-offset": 6,
                        "collision-padding": 12
                      }, {
                        default: re(() => [
                          K[6] || (K[6] = m("b", null, "판정 사유", -1)),
                          m("ul", null, [
                            (v(!0), S(ce, null, De(M.value, (Y, ie) => (v(), S("li", { key: ie }, $(Y), 1))), 128))
                          ])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["open"])
            ]),
            _: 1
          })) : fe("", !0),
          J.value ? (v(), S("span", rS, $(J.value), 1)) : fe("", !0),
          R.value.trend ? (v(), ye(h(Ts), {
            key: 2,
            to: R.value.trend,
            class: "trace-trend"
          }, {
            default: re(() => [...K[7] || (K[7] = [
              qe("트렌드 보기 ", -1),
              m("i", { "aria-hidden": "true" }, "↗", -1)
            ])]),
            _: 1
          }, 8, ["to"])) : fe("", !0)
        ])
      ]),
      (v(), ye($s(R.value.trend ? h(Ts) : "div"), Xe({
        class: ["trace-plot", { "has-unit": R.value.unit }]
      }, R.value.trend ? { to: R.value.trend, "aria-label": R.value.tagId + " 트렌드 열기" } : {}), {
        default: re(() => {
          var Y;
          return [
            R.value.unit ? (v(), S("p", sS, [
              m("span", null, $(h(fn)(R.value.unit)), 1)
            ])) : fe("", !0),
            m("aside", null, [
              m("span", null, $(I(R.value.bounds[1], R.value.bounds)), 1),
              m("span", null, $(I((R.value.bounds[1] + R.value.bounds[0]) / 2, R.value.bounds)), 1),
              m("span", null, $(I(R.value.bounds[0], R.value.bounds)), 1)
            ]),
            m("div", iS, [
              (v(), S("svg", {
                viewBox: "0 0 600 100",
                preserveAspectRatio: "none",
                role: "img",
                "aria-label": [R.value.tagId + " 알람 발생 전후 센서 추이", (Y = g.value) == null ? void 0 : Y.label].filter(Boolean).join(", ")
              }, [
                g.value ? (v(), S("rect", {
                  key: 0,
                  x: "300",
                  y: "0",
                  width: g.value.width,
                  height: "100",
                  fill: "light-dark(#0d0d10, #fff)",
                  "fill-opacity": ".05"
                }, [
                  m("title", null, $(g.value.label), 1)
                ], 8, oS)) : fe("", !0),
                m("defs", null, [
                  m("linearGradient", {
                    id: h(n),
                    x1: "0",
                    y1: "0",
                    x2: "0",
                    y2: "1"
                  }, [...K[8] || (K[8] = [
                    m("stop", {
                      offset: "0",
                      "stop-color": "#2f6fed",
                      "stop-opacity": ".16"
                    }, null, -1),
                    m("stop", {
                      offset: "1",
                      "stop-color": "#2f6fed",
                      "stop-opacity": "0"
                    }, null, -1)
                  ])], 8, lS)
                ]),
                K[9] || (K[9] = m("path", {
                  d: "M0 1H600 M0 50H600 M0 99H600",
                  stroke: "light-dark(rgba(0, 0, 0, .04), rgba(255,255,255,.05))",
                  fill: "none",
                  "vector-effect": "non-scaling-stroke"
                }, null, -1)),
                m("path", {
                  d: R.value.area,
                  fill: `url(#${h(n)})`,
                  stroke: "none"
                }, null, 8, uS),
                K[10] || (K[10] = m("path", {
                  d: "M300 0V100",
                  stroke: "light-dark(rgba(0, 0, 0, .32), rgba(255,255,255,.45))",
                  "stroke-width": "1",
                  "stroke-dasharray": "3 3",
                  "vector-effect": "non-scaling-stroke"
                }, null, -1)),
                m("path", {
                  d: R.value.line,
                  stroke: "#2f6fed",
                  "stroke-width": "1.75",
                  "stroke-linejoin": "round",
                  "stroke-linecap": "round",
                  "vector-effect": "non-scaling-stroke",
                  fill: "none"
                }, null, 8, cS)
              ], 8, aS)),
              R.value.end ? (v(), S("i", {
                key: 0,
                class: "trace-end",
                style: Ct(R.value.end),
                "aria-hidden": "true"
              }, null, 4)) : fe("", !0),
              R.value.message ? (v(), S("b", dS, $(R.value.message), 1)) : fe("", !0)
            ])
          ];
        }),
        _: 1
      }, 16, ["class"])),
      m("footer", null, [
        K[11] || (K[11] = m("span", null, "–15분", -1)),
        m("strong", null, $(h(xs)(e.alarm.occurred_at)) + " 발생 · KST", 1),
        K[12] || (K[12] = m("span", null, "+15분", -1))
      ])
    ]));
  }
}, pS = /* @__PURE__ */ Ft(fS, [["__scopeId", "data-v-4abb21f7"]]);
function xd(e) {
  const t = (n) => n.replace("#", e);
  return {
    nodes: {
      [t("P-#01")]: [70, 200],
      [t("P-#01-S2")]: [128, 200],
      MX: [184, 200, 30, [0, 29, "middle"]],
      HX: [266, 200, 34, [6, -25, "start"]],
      HT: [344, 200, 36, [0, -25, "middle"]],
      RX: [420, 200, 70, "r"],
      SP: [486, 148, 26, [0, 28, "middle"]],
      FR: [550, 190, 130],
      [t("P-#03")]: [622, 96, 30, "t"],
      [t("P-#02")]: [622, 240],
      [t("C-#02")]: [184, 84, 32, [8, 32, "start"]],
      [t("M-#02")]: [130, 84, 26, [0, 32, "middle"]],
      [t("C-#01")]: [312, 84, 32, [-6, -23, "end"]],
      [t("GB-#01")]: [366, 84, 22, [0, -23, "middle"]],
      [t("M-#01")]: [420, 84, 26, [0, -23, "middle"]],
      [t("F-#01")]: [344, 250]
    },
    edges: {
      [t("P-#01>P-#01-S2")]: ["r", "l"],
      [t("P-#01-S2>MX")]: ["r", "l"],
      "MX>HX": ["r", "l"],
      "HX>HT": ["r", "l"],
      "HT>RX": ["r", "l"],
      "RX>HX": ["b", "b@254", 286],
      "HX>SP": ["t", "l"],
      "SP>FR": ["r", "l@148"],
      [t("FR>P-#02")]: ["r@240", "l"],
      [t("FR>P-#03")]: ["t", "l"],
      [t("P-#03>FR")]: ["b", "r@140"],
      [t("C-#02>MX")]: ["b", "t"],
      [t("C-#02>C-#01")]: ["r", "l"],
      [t("SP>C-#01")]: ["t", "t@322", 46],
      [t("C-#01>MX")]: ["b@302", "t@192", 132],
      [t("F-#01>HT")]: ["t", "b"],
      [t("M-#02>C-#02")]: ["r", "l"],
      [t("M-#01>GB-#01")]: ["l", "r"],
      [t("GB-#01>C-#01")]: ["l", "r"]
    },
    streams: [
      ["잔사유 원료", t("P-#01"), "l", "in"],
      ["보충 수소", t("C-#02"), "t", "in"],
      ["연소 공기", t("F-#01"), "l", "in", 10],
      ["탈황유", t("P-#02"), "r", "out"]
    ]
  };
}
const mS = {
  CDU: {
    nodes: {
      "P-8101A": [80, 160],
      "P-8101B": [80, 100],
      DS: [160, 160, 26, [12, 30, "start"]],
      "P-8102A": [160, 222],
      HX: [246, 160, 34, [0, 32, "middle"]],
      HT: [330, 160, 36, [8, 32, "start"]],
      "F-8201": [330, 222],
      AT: [434, 160, 170],
      DR: [520, 56, 26, "r"],
      "P-8302A": [520, 108],
      "P-8301A": [296, 112, 30, "t"],
      "P-8401A": [520, 160],
      "P-8303A": [520, 222]
    },
    edges: {
      "P-8101A>DS": ["r", "l"],
      "P-8101B>DS": ["r", "t"],
      "P-8102A>DS": ["t", "b"],
      "DS>HX": ["r", "l"],
      "HX>HT": ["r", "l"],
      "F-8201>HT": ["t", "b"],
      "HT>AT": ["r", "l@160"],
      "AT>DR": ["t", "l"],
      "DR>P-8302A": ["b", "t"],
      "P-8302A>AT": ["l", "r@108"],
      "AT>P-8301A": ["l@112", "r"],
      "P-8301A>HX": ["l", "t@254"],
      "HX>AT": ["t@238", "l@80"],
      "AT>P-8401A": ["r@160", "l"],
      "AT>P-8303A": ["r@222", "l"]
    },
    streams: [
      ["원유", "P-8101A", "l", "in"],
      ["원유", "P-8101B", "l", "in"],
      ["세정수", "P-8102A", "l", "in"],
      ["연소 공기", "F-8201", "l", "in"],
      ["경유", "P-8401A", "r", "out"],
      ["상압잔사유", "P-8303A", "r", "out"]
    ]
  },
  RFCC: {
    nodes: {
      "P-1101A": [84, 196],
      "P-1101B": [84, 250],
      RX: [174, 196, 66, [24, 20, "start"]],
      REG: [174, 84, 62, [24, 4, "start"]],
      "B-1201": [96, 84, 30, [0, 31, "middle"]],
      "E-1202": [42, 84, 28, [0, 31, "middle"]],
      FR: [290, 170, 150],
      "P-1303A": [382, 120, 30, [20, 4, "start"]],
      "P-1302A": [382, 178, 30, [20, 4, "start"]],
      "P-1301A": [382, 236, 30, [20, 4, "start"]],
      "C-1401": [528, 44, 32, [-14, 32, "end"]],
      "T-1401": [586, 44, 28, [0, 32, "middle"]],
      GR: [528, 144, 96, [-22, 4, "end"]],
      "P-1402A": [492, 238],
      "P-1403A": [572, 238],
      "P-1501A": [620, 108],
      "P-1502A": [620, 162]
    },
    edges: {
      "P-1101A>RX": ["r", "l"],
      "P-1101B>RX": ["r", "b"],
      "RX>FR": ["r", "l@196"],
      "RX>REG": ["t@166", "b@166"],
      "REG>RX": ["b@182", "t@182"],
      "B-1201>REG": ["r", "l"],
      "E-1202>B-1201": ["r", "l"],
      "FR>C-1401": ["t", "l"],
      "T-1401>C-1401": ["l", "r"],
      "C-1401>GR": ["b", "t"],
      "FR>P-1303A": ["r@120", "l"],
      "P-1303A>FR": ["t", "r@98"],
      "FR>P-1302A": ["r@178", "l"],
      "P-1302A>FR": ["t", "r@154"],
      "FR>P-1301A": ["r@236", "l"],
      "P-1301A>FR": ["t", "r@214"],
      "GR>P-1402A": ["b@520", "r"],
      "P-1402A>GR": ["t", "l@170"],
      "GR>P-1403A": ["b@536", "l"],
      "P-1403A>GR": ["t", "r@180"],
      "GR>P-1501A": ["r@108", "l"],
      "GR>P-1502A": ["r@162", "l"]
    },
    streams: [
      ["잔사유 원료", "P-1101A", "l", "in"],
      ["잔사유 원료", "P-1101B", "l", "in"],
      ["공기", "B-1201", "t", "in", 18],
      ["LPG", "P-1501A", "r", "out"],
      ["가솔린", "P-1502A", "r", "out"]
    ]
  },
  HOU: {
    textScale: 1.14,
    // 설비가 많아 작게 보이므로 글자만 키운다.
    nodes: {
      FEED: [48, 232, null, "end"],
      "P-2101": [78, 232],
      "P-2101-S2": [132, 232],
      MIX: [188, 232, 30, [5, 29, "start"]],
      HX: [266, 232, 34, [6, -25, "start"]],
      FURN: [344, 232, 36, [0, -25, "middle"]],
      REACT: [420, 232, 70, "r"],
      SEP: [500, 174, 26, [0, 28, "middle"]],
      STRIP: [574, 208, 100],
      FRAC: [654, 208, 130],
      PRODUCT: [714, 208, null, "start"],
      "P-2601": [724, 116, 30, "t"],
      "P-2701": [616, 356, 30, [20, 4, "start"]],
      H2: [188, 38, null, "middle"],
      "C-2201": [188, 84, 32, [8, 32, "start"]],
      "M-2201": [134, 84, 26, [0, 32, "middle"]],
      "C-2301": [312, 84, 32, [-6, -23, "end"]],
      "GB-2301": [366, 84, 22, [0, -23, "middle"]],
      "M-2301": [420, 84, 26, [0, -23, "middle"]],
      "P-2501": [366, 128],
      LUBE: [436, 128, 26, [0, 29, "middle"]],
      "FN-2401": [344, 292],
      AIRC: [319, 292, null, "end"],
      PURGE: [516, 104, null, "middle"],
      GAS: [574, 122, null, "middle"]
    },
    edges: {
      "FEED>P-2101": ["r", "l"],
      "P-2101>P-2101-S2": ["r", "l"],
      "P-2101-S2>MIX": ["r", "l"],
      "MIX>HX": ["r", "l"],
      "HX>FURN": ["r", "l"],
      "FURN>REACT": ["r", "l"],
      "REACT>HX": ["b", "b@254", 334],
      "HX>SEP": ["t", "l"],
      "SEP>STRIP": ["r", "l@174"],
      "SEP>PURGE": ["t@516", "b"],
      "SEP>C-2301": ["t@485", "t@322", 46],
      "STRIP>GAS": ["t", "b"],
      "STRIP>FRAC": ["r", "l"],
      "FRAC>PRODUCT": ["r@208", "l"],
      "FRAC>P-2601": ["t", "l"],
      "P-2601>FRAC": ["b", "r@164"],
      "FRAC>P-2701": ["l@260", "t"],
      "P-2701>MIX": ["l", "b"],
      "H2>C-2201": ["b", "t"],
      "C-2201>MIX": ["b", "t"],
      "C-2201>C-2301": ["r", "l"],
      "C-2301>MIX": ["b@302", "t@196", 154],
      "AIRC>FN-2401": ["r", "l"],
      "FN-2401>FURN": ["t", "b"],
      "LUBE>P-2501": ["l", "r"],
      "P-2501>C-2301": ["l", "b@322"],
      "P-2501>GB-2301": ["t", "b"],
      "M-2201>C-2201": ["r", "l"],
      "M-2301>GB-2301": ["l", "r"],
      "GB-2301>C-2301": ["l", "r"]
    },
    streams: []
  },
  RHDS: xd("31"),
  VRDS: xd("41")
}, hS = { FEED: "중질유 원료", H2: "보충 수소", PURGE: "퍼지 가스", GAS: "오프가스", PRODUCT: "분별 제품", AIRC: "연소 공기", LUBE: "윤활유 탱크", MIX: "혼합기", MX: "혼합기", HX: "열교환기", FURN: "가열로", HT: "가열로" }, vS = {
  tower: [30, 130],
  vessel: [32, 66],
  drum: [48, 26],
  heater: [38, 36],
  exchanger: [34, 34],
  box: [30, 30],
  reservoir: [32, 26],
  PM: [30, 30],
  CC: [38, 32],
  RC: [38, 28],
  EX: [30, 28],
  ST: [30, 28],
  BL: [30, 30],
  FN: [28, 28],
  MT: [26, 26],
  GB: [24, 22]
}, gS = (e, t) => e === "LUBE" ? "reservoir" : ["DS", "SP", "SEP", "DR"].includes(e) ? "drum" : t, Tt = { cy: 8, r: 13, nozzle: 16, half: 5, bottom: 24 }, Cd = /* @__PURE__ */ new Set(["BL", "FN", "MT", "exchanger"]), Yi = { tower: (e) => e.w / 2, vessel: () => 12, drum: (e) => e.h / 2 };
function kd(e, t, n, r) {
  const s = Math.abs(n) - (t - r);
  return s > 0 ? e - r + Math.sqrt(Math.max(0, r * r - s * s)) : e;
}
const fh = (e) => [...String(e)].reduce((t, n) => t + (/[가-힣]/.test(n) ? 11 : 7), 0);
function Ad(e, t) {
  const [n, r] = t.split("@"), s = e.w / 2, i = e.h / 2;
  if (e.kind === "PM") {
    if (n === "t" || n === "b")
      return { x: r ? Number(r) : e.x, y: e.y + (n === "t" ? -Tt.half : Tt.bottom), dx: 0, dy: n === "t" ? -1 : 1 };
    const d = n === "l" ? -1 : 1, f = r ? Number(r) : e.y, y = d === (e.mirrored ? -1 : 1) ? Tt.nozzle : Math.sqrt(Math.max(0, Tt.r ** 2 - (f - e.y - Tt.cy) ** 2));
    return { x: e.x + d * y, y: f, dx: d, dy: 0 };
  }
  if (n === "l" || n === "r") {
    const d = n === "l" ? -1 : 1, f = r ? Number(r) : e.y, p = Cd.has(e.kind) ? Math.sqrt(Math.max(0, s * s - (f - e.y) ** 2)) : Yi[e.kind] ? kd(s, i, f - e.y, Math.min(Yi[e.kind](e), s, i)) : s;
    return { x: e.x + d * p, y: f, dx: d, dy: 0 };
  }
  const a = n === "t" ? -1 : 1, o = r ? Number(r) : e.x, l = (o - e.x + s) / e.w, u = e.kind === "CC" ? 8 * l : e.kind === "EX" || e.kind === "ST" ? 6 * (1 - l) : 0, c = Cd.has(e.kind) ? Math.sqrt(Math.max(0, i * i - (o - e.x) ** 2)) : Yi[e.kind] ? kd(i, s, o - e.x, Math.min(Yi[e.kind](e), s, i)) : i - u;
  return { x: o, y: e.y + a * c, dx: 0, dy: a };
}
function yS({ x: e, y: t, name: n, anchor: r, textScale: s = 1 }, i) {
  const a = fh(n) * s, o = r === "end" ? e - a : r === "middle" ? e - a / 2 : e;
  return i === "t" ? { x: e, y: t - 9, dx: 0, dy: -1 } : i === "b" ? { x: e, y: t + 9, dx: 0, dy: 1 } : i === "l" ? { x: o - 4, y: t, dx: -1, dy: 0 } : { x: o + a + 4, y: t, dx: 1, dy: 0 };
}
function bS(e, t, n) {
  let r = [];
  return n !== void 0 ? r = [{ x: e.x, y: n }, { x: t.x, y: n }] : e.dx && t.dy ? r = [{ x: t.x, y: e.y }] : e.dy && t.dx ? r = [{ x: e.x, y: t.y }] : e.dx && Math.abs(e.y - t.y) > 0.5 ? r = [{ x: (e.x + t.x) / 2, y: e.y }, { x: (e.x + t.x) / 2, y: t.y }] : e.dy && Math.abs(e.x - t.x) > 0.5 && (r = [{ x: e.x, y: (e.y + t.y) / 2 }, { x: t.x, y: (e.y + t.y) / 2 }]), [e, ...r, t];
}
const Rd = (e) => e.map((t, n) => `${n ? "L" : "M"}${Math.round(t.x * 10) / 10} ${Math.round(t.y * 10) / 10}`).join(" "), _S = { class: "pfd-shape" }, IS = ["x", "y", "width", "height", "rx"], wS = ["d"], SS = ["x", "y", "width", "height"], PS = ["d"], xS = ["x", "y", "width", "height", "rx"], CS = ["d"], kS = ["d"], AS = ["d"], RS = ["r"], TS = ["d"], ES = ["x", "y", "width", "height"], MS = ["d"], OS = ["x", "y", "width", "height"], $S = ["d"], DS = ["transform"], qS = ["d"], BS = ["d"], NS = ["cy", "r"], FS = ["d"], LS = ["cy"], VS = ["d"], US = ["x", "y", "width", "height"], GS = ["d"], HS = ["d"], jS = {
  key: 0,
  d: "M-5 -9V9M3 -10V10"
}, zS = ["r"], KS = ["transform", "d"], WS = ["r"], XS = ["x", "y", "width", "height"], YS = ["x", "y", "width", "height"], ZS = {
  __name: "PfdShape",
  props: { kind: { type: String, required: !0 }, w: { type: Number, required: !0 }, h: { type: Number, required: !0 }, mirrored: Boolean, floors: { type: Number, default: 5 } },
  setup(e) {
    const t = e, n = x(() => t.w / 2), r = x(() => t.h / 2), s = x(() => Array.from({ length: t.floors }, (i, a) => -r.value + n.value + (t.h - t.w) * a / (t.floors - 1)));
    return (i, a) => (v(), S("g", _S, [
      e.kind === "tower" ? (v(), S(ce, { key: 0 }, [
        m("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: n.value
        }, null, 8, IS),
        m("path", {
          d: s.value.map((o) => `M${-n.value} ${o}H${n.value}`).join("")
        }, null, 8, wS)
      ], 64)) : e.kind === "vessel" ? (v(), S(ce, { key: 1 }, [
        m("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: "12"
        }, null, 8, SS),
        m("path", {
          d: `M${-n.value} ${-r.value + 14}H${n.value}M${-n.value} ${r.value - 14}H${n.value}M${-n.value} ${-r.value + 14}L${n.value} ${r.value - 14}`
        }, null, 8, PS)
      ], 64)) : e.kind === "drum" ? (v(), S(ce, { key: 2 }, [
        m("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: r.value
        }, null, 8, xS),
        m("path", {
          d: `M${-n.value + r.value} ${-r.value}V${r.value}M${n.value - r.value} ${-r.value}V${r.value}`
        }, null, 8, CS)
      ], 64)) : e.kind === "heater" ? (v(), S(ce, { key: 3 }, [
        m("path", {
          class: "body",
          d: `M${-n.value} ${r.value}V-6L-7 ${-r.value}H7L${n.value} -6V${r.value}Z`
        }, null, 8, kS),
        m("path", {
          d: `M${-n.value} 5H-11L-6 -3L0 13L6 -3L11 5H${n.value}`
        }, null, 8, AS)
      ], 64)) : e.kind === "exchanger" ? (v(), S(ce, { key: 4 }, [
        m("circle", {
          class: "body",
          r: n.value
        }, null, 8, RS),
        m("path", {
          d: `M${-n.value} 0H-8L-4 -8L4 8L8 0H${n.value}`
        }, null, 8, TS)
      ], 64)) : e.kind === "box" ? (v(), S(ce, { key: 5 }, [
        m("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: "4"
        }, null, 8, ES),
        m("path", {
          d: `M${2 - n.value} ${2 - r.value}L${n.value - 2} ${r.value - 2}M${n.value - 2} ${2 - r.value}L${2 - n.value} ${r.value - 2}`
        }, null, 8, MS)
      ], 64)) : e.kind === "reservoir" ? (v(), S(ce, { key: 6 }, [
        m("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: "3"
        }, null, 8, OS),
        m("path", {
          d: `M${-n.value} 2q4 -4 8 0t8 0t8 0t8 0`
        }, null, 8, $S)
      ], 64)) : e.kind === "PM" ? (v(), S("g", {
        key: 7,
        transform: e.mirrored ? "scale(-1 1)" : void 0
      }, [
        m("path", {
          class: "body",
          d: `M-6 ${h(Tt).cy + 10}L-11 ${h(Tt).bottom}H11L6 ${h(Tt).cy + 10}Z`
        }, null, 8, qS),
        m("path", {
          class: "body",
          d: `M0 ${-h(Tt).half}H${h(Tt).nozzle}V${h(Tt).half}H0Z`
        }, null, 8, BS),
        m("circle", {
          class: "body",
          cy: h(Tt).cy,
          r: h(Tt).r
        }, null, 8, NS),
        m("path", {
          class: "join",
          d: `M1 ${-h(Tt).half}H10`
        }, null, 8, FS),
        m("circle", {
          class: "mark",
          cy: h(Tt).cy,
          r: "3.5"
        }, null, 8, LS)
      ], 8, DS)) : e.kind === "CC" ? (v(), S("path", {
        key: 8,
        class: "body",
        d: `M${-n.value} ${-r.value}L${n.value} ${-r.value + 8}V${r.value - 8}L${-n.value} ${r.value}Z`
      }, null, 8, VS)) : e.kind === "RC" ? (v(), S(ce, { key: 9 }, [
        m("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: "2"
        }, null, 8, US),
        m("path", {
          d: `M-2 ${-r.value + 3}V${r.value - 3}M-2 0H${n.value - 3}`
        }, null, 8, GS)
      ], 64)) : e.kind === "EX" || e.kind === "ST" ? (v(), S(ce, { key: 10 }, [
        m("path", {
          class: "body",
          d: `M${-n.value} ${-r.value + 6}L${n.value} ${-r.value}V${r.value}L${-n.value} ${r.value - 6}Z`
        }, null, 8, HS),
        e.kind === "ST" ? (v(), S("path", jS)) : fe("", !0)
      ], 64)) : e.kind === "BL" || e.kind === "FN" ? (v(), S(ce, { key: 11 }, [
        m("circle", {
          class: "body",
          r: n.value
        }, null, 8, zS),
        a[0] || (a[0] = m("circle", {
          r: 3,
          class: "mark"
        }, null, -1)),
        (v(), S(ce, null, De([0, 120, 240], (o) => m("path", {
          key: o,
          transform: `rotate(${o})`,
          d: `M0 -3C-7 -5 -6 ${-n.value + 3} 0 ${-n.value + 3}C4 -9 3 -6 0 -3`
        }, null, 8, KS)), 64))
      ], 64)) : e.kind === "MT" ? (v(), S(ce, { key: 12 }, [
        m("circle", {
          class: "body",
          r: n.value
        }, null, 8, WS),
        a[1] || (a[1] = m("path", { d: "M-5.5 5V-5L0 1L5.5 -5V5" }, null, -1))
      ], 64)) : e.kind === "GB" ? (v(), S(ce, { key: 13 }, [
        m("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: "3"
        }, null, 8, XS),
        a[2] || (a[2] = m("circle", {
          cx: "-4",
          cy: "0",
          r: "5"
        }, null, -1)),
        a[3] || (a[3] = m("circle", {
          cx: "6",
          cy: "0",
          r: "3.5"
        }, null, -1))
      ], 64)) : (v(), S("rect", {
        key: 14,
        class: "body",
        x: -n.value,
        y: -r.value,
        width: e.w,
        height: e.h,
        rx: "3"
      }, null, 8, YS))
    ]));
  }
}, Td = /* @__PURE__ */ Ft(ZS, [["__scopeId", "data-v-aaa95764"]]), JS = ["viewBox", "aria-label"], QS = ["id"], eP = { "aria-hidden": "true" }, tP = ["data-severity", "onAnimationend"], nP = ["d"], rP = ["d"], sP = ["d", "marker-end"], iP = ["d"], aP = ["d"], oP = ["d", "marker-end"], lP = ["x", "y", "text-anchor"], uP = ["data-severity", "title", "aria-label"], cP = ["x", "y", "text-anchor"], dP = ["x", "y", "width", "height"], fP = ["x", "y", "text-anchor"], pP = {
  key: 0,
  class: "pfd-badge"
}, mP = ["cx", "cy"], hP = ["x", "y"], vP = {
  __name: "PlantPfd",
  props: {
    plant: { type: String, required: !0 },
    topology: { type: Object, required: !0 },
    // route: 강조할 경로의 설비 ID 목록(없으면 전체를 같은 진하기로)
    route: { type: Array, default: null },
    // group: 강조할 Unit Group의 설비 ID 목록. 묶음 설비·함께 보일 공정 설비에 닿는 배관까지 진하게 둔다.
    group: { type: Array, default: null },
    // groupExtra: 묶음과 함께 진하게 보일 공정 설비·라벨 ID (plant-hierarchy.js의 GROUP_EXTRA_NODES)
    groupExtra: { type: Array, default: () => [] },
    // ready: 이 공장의 알람을 받았는지. 받기 전에는 아무것도 흐르지 않는다.
    ready: Boolean,
    nodeState: { type: Function, required: !0 },
    flowState: { type: Function, required: !0 },
    severity: { type: Function, required: !0 },
    alarmCount: { type: Function, required: !0 },
    label: { type: Function, required: !0 },
    link: { type: Function, required: !0 }
  },
  setup(e) {
    const t = e, n = Ds(), r = x(() => mS[t.plant]), s = (k) => k.kind === "PM" ? { up: Tt.half, down: Tt.bottom } : { up: k.h / 2, down: k.h / 2 };
    function i(k, D = "b") {
      const E = k.w / 2, { up: X, down: _e } = s(k), [de, Be, Ie] = Array.isArray(D) ? D : D === "t" ? [0, -X - 8, "middle"] : D === "l" ? [-E - 8, 4, "end"] : D === "r" ? [E + 8, 4, "start"] : [0, _e + 15, "middle"];
      return { x: k.x + de, y: k.y + Be, anchor: Ie };
    }
    const a = (k) => k.kind === "PM" ? { x: k.x + 14, y: k.y + 17 } : { x: k.x + k.w / 2, y: k.y + s(k).down - (k.kind === "GB" ? -1.5 : 4) };
    function o(k, D) {
      const E = D.x - k.x, X = D.y - k.y;
      return Math.abs(E) >= Math.abs(X) ? E >= 0 ? ["r", "l"] : ["l", "r"] : X >= 0 ? ["b", "t"] : ["t", "b"];
    }
    const l = (k, D) => k.terminal ? yS(k, D[0]) : Ad(k, D);
    function u(k, D) {
      const E = Object.entries(r.value.nodes).filter(([Ie]) => t.topology.nodes[Ie]).map(([Ie, [Pe, Ne, Me, ke]]) => {
        const G = t.topology.nodes[Ie], ue = gS(Ie, G.kind), se = hS[Ie] || t.label(Ie), xe = Pe * k, _ = Ne * D;
        if (ue === "terminal") return { id: Ie, kind: ue, x: xe, y: _, w: 0, h: 0, terminal: !0, anchor: ke || "start", name: se, textScale: r.value.textScale };
        const [w, C] = vS[ue] || [32, 30], A = !!G.group, L = ue === "PM" && Object.entries(r.value.edges).some(([me, [ne, Ce]]) => {
          const [be, Re] = me.split(">");
          return be === Ie && ne.startsWith("l") || Re === Ie && Ce.startsWith("r");
        }), W = ue === "tower" || ue === "vessel", le = Math.max(3, Math.round((Me || C) / 24)), pe = { id: Ie, kind: ue, x: xe, y: _, w, h: (Me || C) * (W ? D : 1), floors: le, name: se, rotating: A, mirrored: L, text: A ? Ie : se };
        return { ...pe, at: i(pe, ke) };
      }), X = new Map(E.map((Ie) => [Ie.id, Ie])), _e = (Ie, Pe) => Ie.replace(/^([lrtb])@(.+)$/, (Ne, Me, ke) => Me === "l" || Me === "r" ? `${Me}@${ke * D}` : `${Me}@${X.get(Pe).x + (ke - r.value.nodes[Pe][0])}`), de = t.topology.edges.map(([Ie, Pe, , Ne], Me) => {
        const ke = X.get(Ie), G = X.get(Pe);
        if (!ke || !G) return null;
        const ue = Ie + ">" + Pe, [se, xe, _] = r.value.edges[ue] || o(ke, G), w = l(ke, _e(se, Ie));
        G.terminal && w.dx === 0 && (G.x = w.x);
        const C = bS(w, l(G, _e(xe, Pe)), _ === void 0 ? _ : _ * D);
        return { key: ue + Me, id: ue, points: C, d: Rd(C), shaft: Ne === "drives" };
      }).filter(Boolean), Be = (r.value.streams || []).filter(([, Ie]) => X.has(Ie)).map(([Ie, Pe, Ne, Me, ke = 22], G) => {
        const ue = Ad(X.get(Pe), Ne), se = { x: ue.x + ue.dx * ke, y: ue.y + ue.dy * ke }, xe = ue.dx < 0 ? "end" : ue.dx > 0 ? "start" : "middle", _ = { x: se.x + ue.dx * 4, y: se.y + (ue.dy < 0 ? -5 : ue.dy > 0 ? 12 : 4) };
        return { key: G, id: Pe, way: Me, name: Ie, anchor: xe, at: _, d: Rd(Me === "in" ? [se, ue] : [ue, se]), points: [ue, se] };
      });
      return { nodes: E, edges: de, streams: Be };
    }
    function c({ nodes: k, edges: D, streams: E }) {
      const X = [], _e = [], de = (Pe, Ne) => {
        X.push(Pe), _e.push(Ne);
      }, Be = r.value.textScale || 1, Ie = (Pe, Ne, Me, ke) => {
        const G = fh(ke) * Be, ue = Me === "end" ? Pe - G : Me === "middle" ? Pe - G / 2 : Pe;
        de(ue, Ne - 9 * Be), de(ue + G, Ne + 3 * Be);
      };
      for (const Pe of k) {
        if (Pe.terminal) {
          Ie(Pe.x, Pe.y + 4, Pe.anchor, Pe.name);
          continue;
        }
        const { up: Ne, down: Me } = s(Pe);
        if (de(Pe.x - Pe.w / 2 - 4, Pe.y - Ne - 4), de(Pe.x + Pe.w / 2 + 4, Pe.y + Me + 4), Pe.rotating && t.alarmCount(Pe.id)) {
          const ke = a(Pe);
          de(ke.x - 9, ke.y - 9), de(ke.x + 9, ke.y + 9);
        }
        Ie(Pe.at.x, Pe.at.y, Pe.at.anchor, Pe.text);
      }
      for (const Pe of [...D, ...E]) for (const Ne of Pe.points) de(Ne.x, Ne.y);
      for (const Pe of E) Ie(Pe.at.x, Pe.at.y, Pe.anchor, Pe.name);
      return X.length ? { x: Math.min(...X), y: Math.min(..._e), w: Math.max(...X) - Math.min(...X), h: Math.max(..._e) - Math.min(..._e) } : { x: 0, y: 0, w: 100, h: 100 };
    }
    const d = /* @__PURE__ */ F(null), f = /* @__PURE__ */ F(0);
    let p;
    It(() => {
      !window.ResizeObserver || !d.value || (p = new ResizeObserver(([k]) => {
        const { width: D, height: E } = k.contentRect;
        D && E && (f.value = D / E);
      }), p.observe(d.value.parentElement));
    }), Jt(() => p == null ? void 0 : p.disconnect());
    const y = x(() => {
      if (!f.value) return [1, 1];
      const k = c(u(1, 1)), D = (E) => Math.min(1.5, Math.max(1, E));
      return [D(f.value * k.h / k.w), D(k.w / f.value / k.h)];
    }), g = x(() => u(...y.value)), b = x(() => {
      const k = c(g.value), D = 4;
      return `${k.x - D} ${k.y - D} ${k.w + D * 2} ${k.h + D * 2}`;
    }), P = x(() => {
      if (t.group) {
        const D = /* @__PURE__ */ new Set([...t.group, ...t.groupExtra]);
        return { nodes: D, edges: new Set(t.topology.edges.filter(([E, X]) => D.has(E) || D.has(X)).map(([E, X]) => E + ">" + X)) };
      }
      if (!t.route) return null;
      const k = t.route;
      return { nodes: new Set(k), edges: new Set(k.slice(1).map((D, E) => k[E] + ">" + D)) };
    }), I = x(() => g.value.nodes), R = x(() => g.value.edges.map((k) => {
      const [D, E] = k.id.split(">");
      return { ...k, state: t.flowState(D, E), dim: !!(P.value && !P.value.edges.has(k.id)) };
    })), T = x(() => g.value.streams.map((k) => {
      const D = k.way === "out" ? t.nodeState(k.id) : "";
      return { ...k, state: D === "outlet" || D === "downstream" ? D : "stream", dim: !!(P.value && !P.value.nodes.has(k.id)) };
    })), U = (k) => !!(P.value && !P.value.nodes.has(k)), J = x(() => I.value.some((k) => k.rotating && t.alarmCount(k.id))), O = (k) => t.ready && !k.shaft && (J.value ? ["outlet", "downstream"] : ["normal", "stream"]).includes(k.state), M = x(() => t.ready ? { plant: t.plant, byId: Object.fromEntries(I.value.filter((k) => k.rotating).map((k) => [k.id, t.alarmCount(k.id)])) } : null), z = /* @__PURE__ */ F(/* @__PURE__ */ new Set());
    Ae(M, (k, D) => {
      if (!k || !D || k.plant !== D.plant) {
        z.value = /* @__PURE__ */ new Set();
        return;
      }
      const E = Object.keys(k.byId).filter((X) => k.byId[X] > (D.byId[X] || 0));
      E.length && (z.value = /* @__PURE__ */ new Set([...z.value, ...E]));
    });
    const q = (k) => {
      z.value = new Set([...z.value].filter((D) => D !== k));
    }, K = (k) => n.push(t.link(k)), Y = (k) => {
      const D = k.rotating ? t.alarmCount(k.id) : 0;
      return `${k.id} · ${k.name}` + (D ? `
활성 알람 ${D}건` : "");
    }, ie = /* @__PURE__ */ F(""), ae = (k) => k.rotating ? {
      role: "link",
      tabindex: 0,
      "aria-label": `${k.id} ${k.name}${t.alarmCount(k.id) ? ` 활성 알람 ${t.alarmCount(k.id)}건` : ""}, 3D view`,
      onClick: () => K(k.id),
      onKeydown: (D) => {
        D.key === "Enter" && (D.preventDefault(), K(k.id));
      },
      onPointerenter: () => {
        ie.value = k.id;
      },
      onPointerleave: () => {
        ie.value = "";
      },
      onFocus: () => {
        ie.value = k.id;
      },
      onBlur: () => {
        ie.value = "";
      }
    } : {};
    return (k, D) => (v(), S("svg", {
      ref_key: "svg",
      ref: d,
      class: "pfd",
      style: Ct({ "--pfd-text": r.value.textScale || 1 }),
      viewBox: b.value,
      preserveAspectRatio: "xMidYMid meet",
      role: "group",
      "aria-label": `${e.plant} 공정 흐름도`
    }, [
      m("defs", null, [
        (v(), S(ce, null, De(["normal", "outlet", "downstream", "unknown", "stream"], (E) => m("marker", {
          id: `pfd-arrow-${E}`,
          key: E,
          viewBox: "0 0 10 10",
          refX: "9.5",
          refY: "5",
          markerUnits: "userSpaceOnUse",
          markerWidth: "7",
          markerHeight: "7",
          orient: "auto"
        }, [
          m("path", {
            d: "M0 1.5L10 5L0 8.5z",
            class: Ge(`pfd-arrow ${E}`)
          }, null, 2)
        ], 8, QS)), 64))
      ]),
      m("g", eP, [
        (v(!0), S(ce, null, De(I.value.filter((E) => E.rotating), (E) => (v(), S("g", {
          key: E.id,
          class: Ge(["pfd-halo", { active: ie.value === E.id, fresh: z.value.has(E.id), dim: U(E.id) }]),
          "data-severity": e.severity(E.id),
          onAnimationend: (X) => q(E.id)
        }, [
          oe(Td, {
            kind: E.kind,
            w: E.w,
            h: E.h,
            mirrored: E.mirrored,
            transform: `translate(${E.x} ${E.y})`
          }, null, 8, ["kind", "w", "h", "mirrored", "transform"])
        ], 42, tP))), 128))
      ]),
      m("g", null, [
        (v(!0), S(ce, null, De(R.value, (E) => (v(), S("g", {
          key: E.key,
          class: Ge(["pfd-pipe", { dim: E.dim }])
        }, [
          m("path", {
            d: E.d,
            class: Ge(["pfd-line", E.state])
          }, null, 10, nP),
          O(E) ? (v(), S("path", {
            key: 0,
            d: E.d,
            class: Ge(["pfd-flow", E.state]),
            "aria-hidden": "true"
          }, null, 10, rP)) : fe("", !0),
          E.shaft ? fe("", !0) : (v(), S("path", {
            key: 1,
            d: E.d,
            class: "pfd-tip",
            "marker-end": `url(#pfd-arrow-${E.state})`
          }, null, 8, sP))
        ], 2))), 128)),
        (v(!0), S(ce, null, De(T.value, (E) => (v(), S("g", {
          key: E.key,
          class: Ge(["pfd-stream pfd-pipe", { dim: E.dim }])
        }, [
          m("path", {
            d: E.d,
            class: Ge(["pfd-line", E.state])
          }, null, 10, iP),
          O(E) ? (v(), S("path", {
            key: 0,
            d: E.d,
            class: Ge(["pfd-flow", E.state]),
            "aria-hidden": "true"
          }, null, 10, aP)) : fe("", !0),
          m("path", {
            d: E.d,
            class: "pfd-tip",
            "marker-end": `url(#pfd-arrow-${E.state})`
          }, null, 8, oP),
          m("text", {
            x: E.at.x,
            y: E.at.y,
            "text-anchor": E.anchor
          }, $(E.name), 9, lP)
        ], 2))), 128))
      ]),
      (v(!0), S(ce, null, De(I.value, (E) => (v(), S("g", Xe({
        key: E.id,
        class: ["pfd-node", E.rotating ? "rotating" : E.terminal ? "terminal" : "unit", { dim: U(E.id) }],
        "data-severity": E.rotating ? e.severity(E.id) : void 0,
        title: Y(E),
        "aria-label": `${E.id} ${E.name}`
      }, { ref_for: !0 }, ae(E)), [
        E.terminal ? (v(), S("text", {
          key: 0,
          x: E.x,
          y: E.y + 4,
          "text-anchor": E.anchor,
          class: "pfd-terminal"
        }, $(E.name), 9, cP)) : (v(), S(ce, { key: 1 }, [
          m("rect", {
            class: "pfd-hit",
            x: E.x - E.w / 2 - 4,
            y: E.y - s(E).up - 4,
            width: E.w + 8,
            height: s(E).up + s(E).down + 8,
            rx: "6"
          }, null, 8, dP),
          oe(Td, {
            kind: E.kind,
            w: E.w,
            h: E.h,
            floors: E.floors,
            mirrored: E.mirrored,
            transform: `translate(${E.x} ${E.y})`
          }, null, 8, ["kind", "w", "h", "floors", "mirrored", "transform"]),
          m("text", {
            x: E.at.x,
            y: E.at.y,
            "text-anchor": E.at.anchor,
            class: "pfd-label"
          }, $(E.text), 9, fP),
          E.rotating && e.alarmCount(E.id) ? (v(), S("g", pP, [
            m("circle", {
              cx: a(E).x,
              cy: a(E).y,
              r: "8.5"
            }, null, 8, mP),
            m("text", {
              x: a(E).x,
              y: a(E).y + 3.5,
              "text-anchor": "middle"
            }, $(e.alarmCount(E.id)), 9, hP)
          ])) : fe("", !0)
        ], 64))
      ], 16, uP))), 128))
    ], 12, JS));
  }
}, gP = /* @__PURE__ */ Ft(vP, [["__scopeId", "data-v-2cf14df0"]]), yP = { class: "donut-block" }, bP = { class: "donut-wrap" }, _P = ["aria-label"], IP = {
  viewBox: "0 0 100 100",
  "aria-hidden": "true"
}, wP = ["stroke", "stroke-dasharray", "stroke-dashoffset"], SP = { class: "donut-hole" }, PP = { key: 0 }, xP = { class: "donut-legend" }, CP = ["title"], kP = {
  key: 0,
  class: "donut-caption"
}, AP = {
  __name: "DonutChart",
  props: {
    segments: { type: Array, required: !0 },
    centerValue: { type: [String, Number], default: "" },
    centerLabel: { type: String, default: "" },
    unit: { type: String, default: "" },
    caption: { type: String, default: "" },
    label: { type: String, default: "" }
  },
  setup(e) {
    const t = e, n = x(() => t.segments.reduce((u, c) => u + (c.count || 0), 0)), r = 45, s = 5.5, i = 3.5, a = s / 2 / r * 180 / Math.PI, o = x(() => {
      if (!n.value) return [];
      let u = 0;
      return t.segments.flatMap((c) => {
        const d = (c.count || 0) / n.value * 360, f = u;
        if (u += d, !(c.count > 0) || c.key === "NONE") return [];
        if (d > 359.9) return [{ key: c.key, color: c.color, dash: null, offset: 0 }];
        const p = Math.max(0.01, d - 2 * a - i);
        return [{ key: c.key, color: c.color, dash: `${p} 360`, offset: -(f + (d - p) / 2) }];
      });
    }), l = x(() => `${t.label} ${t.segments.map((u) => `${u.label} ${u.count}`).join(", ")}`);
    return (u, c) => (v(), S("div", yP, [
      m("div", bP, [
        m("div", {
          class: "donut",
          role: "img",
          "aria-label": l.value
        }, [
          (v(), S("svg", IP, [
            m("g", {
              transform: "rotate(-90 50 50)",
              fill: "none",
              "stroke-width": s
            }, [
              m("circle", {
                class: "donut-track",
                cx: "50",
                cy: "50",
                r
              }),
              (v(!0), S(ce, null, De(o.value, (d) => (v(), S("circle", {
                key: d.key,
                cx: "50",
                cy: "50",
                r,
                pathLength: "360",
                "stroke-linecap": "round",
                stroke: d.color,
                "stroke-dasharray": d.dash,
                "stroke-dashoffset": d.offset
              }, null, 8, wP))), 128))
            ])
          ])),
          m("div", SP, [
            m("strong", null, [
              qe($(e.centerValue), 1),
              e.unit ? (v(), S("small", PP, $(e.unit), 1)) : fe("", !0)
            ]),
            m("span", null, $(e.centerLabel), 1)
          ])
        ], 8, _P),
        m("ul", xP, [
          (v(!0), S(ce, null, De(e.segments, (d) => (v(), S("li", {
            key: d.key,
            class: Ge({ zero: !(d.count > 0) })
          }, [
            m("i", {
              style: Ct({ background: d.color, color: d.color })
            }, null, 4),
            m("span", {
              title: d.label
            }, $(d.label), 9, CP),
            m("b", null, $(d.count), 1)
          ], 2))), 128))
        ])
      ]),
      e.caption ? (v(), S("p", kP, $(e.caption), 1)) : fe("", !0)
    ]));
  }
}, Qo = /* @__PURE__ */ Ft(AP, [["__scopeId", "data-v-b360af46"]]), RP = ["data-view", "data-chat-screen-summary"], TP = {
  key: 0,
  role: "alert"
}, EP = ["aria-label"], MP = { class: "alarm-surface" }, OP = { key: 0 }, $P = ["aria-label", "title"], DP = {
  key: 0,
  class: "board-error",
  role: "alert"
}, qP = {
  key: 1,
  class: "board-empty"
}, BP = {
  key: 2,
  class: "board-empty"
}, NP = {
  key: 3,
  class: "board-empty"
}, FP = { class: "alarm-rank" }, LP = ["aria-pressed", "title", "onPointerenter", "onFocus", "onClick"], VP = { class: "alarm-rank__no" }, UP = { class: "alarm-rank__main" }, GP = { class: "alarm-rank__equip" }, HP = {
  key: 0,
  class: "alarm-rank__id"
}, jP = ["title"], zP = ["data-priority", "aria-label"], KP = { class: "alarm-rank__meta" }, WP = { class: "alarm-rank__score" }, XP = { key: 0 }, YP = { key: 1 }, ZP = ["datetime"], JP = { class: "rank-controls" }, QP = {
  key: 2,
  class: "trace-panel"
}, ex = { class: "board-empty" }, tx = {
  class: "short-nav",
  "aria-label": "대시보드 영역"
}, nx = ["aria-pressed", "onClick"], rx = { class: "plant-flow" }, sx = {
  class: "plant-picker",
  "aria-label": "플랜트 선택"
}, ix = ["aria-pressed", "title", "onClick"], ax = { class: "plant-code" }, ox = { class: "plant-name" }, lx = ["title"], ux = ["aria-label"], cx = { class: "sr-only" }, dx = { class: "pfd-head" }, fx = { class: "pfd-bars" }, px = ["aria-label", "title"], mx = ["data-priority", "data-tip-label", "data-tip-value"], hx = ["aria-label", "title"], vx = ["data-handling", "data-tip-label", "data-tip-value"], gx = { class: "pfd-wrap" }, yx = {
  class: "summary-tabs",
  "aria-label": "현황 선택"
}, bx = ["aria-pressed", "onClick"], _x = { class: "summaries" }, Ix = {
  key: 1,
  class: "board-error",
  role: "status"
}, wx = {
  key: 2,
  class: "board-empty"
}, Sx = 3e3, Px = {
  __name: "DashboardView",
  setup(e) {
    const t = { HIGH: 0, MEDIUM: 1, LOW: 2 }, n = (ee) => String(ee.priority ?? "").toUpperCase(), r = (ee) => Object.hasOwn(t, n(ee)) ? t[n(ee)] : 3, s = Ri(), i = ow(), a = Ti(), o = xi(), l = Ds(), u = ps.map((ee) => ee.id), c = /* @__PURE__ */ F(Uw(u)), d = /* @__PURE__ */ F(""), f = x(() => ps.find((ee) => ee.id === o.query.plant) || ps.find((ee) => ee.id === (c.value || d.value)) || ps[0]), p = window.refineryModel, y = (ee) => Object.values(p[ee].nodes).filter((B) => B.group).length, g = x(() => p[f.value.id]), b = x(() => a.status === "ready");
    let P = !1, I = null;
    function R() {
      clearTimeout(I), !P && (P = !0, d.value = Hw(a.alarms, u), console.info("[dashboard] initial plant decided", { plant: d.value || u[0], received: u.filter((ee) => a.hasPlant(ee)).length }));
    }
    Ae(() => [b.value, ps.every((ee) => a.hasPlant(ee.id))], ([ee, B]) => {
      P || c.value || !ee || (B ? R() : I ?? (I = setTimeout(R, Sx)));
    }, { immediate: !0 }), Jt(() => clearTimeout(I));
    const T = x(() => a.hasPlant(f.value.id)), U = x(() => a.status === "error" ? ka(a.error) : null), J = x(() => U.value ? U.value.title : "실시간 알람을 불러오는 중…"), O = x(() => U.value ? na.offline : Xm(a.connection)), M = x(() => {
      var ee;
      return xw(((ee = s.snapshot) == null ? void 0 : ee.equipment) || [], a.alarms, b.value);
    }), z = x(() => M.value.filter((ee) => ee.eq.plant === f.value.id)), q = (ee) => ee.name ? ee.name.replace(new RegExp("(?<=[가-힣][^()]*?)\\s*\\([^()가-힣]*\\)$"), "") : ee.equipmentId, K = x(() => {
      const ee = new Map(M.value.map((B) => [bs(B.eq.plant, B.eq.equipmentId), B]));
      return a.alarms.map((B) => {
        const V = ee.get(bs(B.plant, B.equip_id));
        return {
          alarm: B,
          eq: (V == null ? void 0 : V.eq) ?? { plant: B.plant, equipmentId: B.equip_id },
          count: (V == null ? void 0 : V.open.length) ?? 1
        };
      });
    }), Y = x(() => kw(K.value.filter((ee) => ee.alarm.plant === f.value.id && lh(ee.alarm, s.equipment, o.query.signal)))), ie = [["LOW", "Low"], ["MEDIUM", "Medium"], ["HIGH", "High"], ["NONE", "미분류"]], ae = x(() => ie.map(([ee, B]) => ({
      key: ee,
      label: B,
      count: Y.value.filter((V) => (Object.hasOwn(t, n(V.alarm)) ? n(V.alarm) : "NONE") === ee).length
    }))), k = (ee, B, V) => {
      const he = B.filter((te) => te.count);
      return he.length ? `${ee} · ${he.map((te) => `${te.label} ${te.count}건`).join(", ")}` : V;
    }, D = x(() => k(`${f.value.id} 열린 알람`, ae.value, `${f.value.id} 열린 알람 없음`)), E = x(() => eh(Y.value.map((ee) => ee.alarm))), X = x(() => [...i.alarms, ...Object.values(i.resolved)]), _e = (ee) => a.activeCount(ee), de = (ee) => a.alarms.filter((B) => bs(B.plant, B.equip_id) === bs(f.value.id, ee)).length, Be = x(() => new Map(z.value.filter((ee) => ee.open.length).map((ee) => [ee.eq.equipmentId, ee.open]))), Ie = x(() => Cw(g.value, Be.value.keys())), Pe = x(() => new Set([...Ie.value].map((ee) => g.value.edges[ee][1]).filter((ee) => !Be.value.has(ee)))), Ne = (ee) => T.value ? Be.value.has(ee) ? "outlet" : Pe.value.has(ee) ? "downstream" : "normal" : "unknown";
    function Me(ee, B) {
      const V = g.value.edges.findIndex(([he, te]) => he === ee && te === B);
      return V < 0 || !T.value ? "unknown" : Be.value.has(ee) ? "outlet" : Ie.value.has(V) ? "downstream" : "normal";
    }
    const ke = a.dashboard, G = /* @__PURE__ */ F(ke.plant === f.value.id && typeof ke.pathIndex == "string" ? ke.pathIndex : -1), ue = /* @__PURE__ */ F(1e3), se = /* @__PURE__ */ F(null), xe = x(() => Eu(f.value.id)), _ = x(() => typeof G.value == "string" ? G.value : null), w = x(() => _.value ? Object.keys(g.value.nodes).filter((ee) => g.value.nodes[ee].unit_group_id === _.value) : null), C = x(() => _.value ? (jw[_.value] || []).filter((ee) => g.value.nodes[ee]) : []), A = x(() => [{ value: -1, label: "전체 흐름" }, ...xe.value.map((ee) => ({ value: ee.id, label: ee.name }))]), L = (ee) => ({ path: "/3d-view", query: { plant: f.value.id, ...ee ? { asset: ee } : {} } }), W = (ee) => ({ path: "/equip", query: { equip_id: ee.equipmentKey || ee.equipmentId } }), le = (ee) => fn(Vw[ee] || g.value.nodes[ee].name.split(" (")[0]);
    function pe(ee) {
      return c.value = ee, Gw(ee), l.replace({ query: { ...o.query, plant: ee } });
    }
    Ae(f, () => {
      G.value = -1;
    }, { flush: "sync" });
    let me;
    Ae([f, G], () => {
      Object.assign(a.dashboard, { plant: f.value.id, pathIndex: G.value });
    }, { immediate: !0 });
    const ne = x({ get: () => a.dashboard.selectedKey, set: (ee) => {
      a.dashboard.selectedKey = ee;
    } }), Ce = x(() => Y.value.find((ee) => bt(ee.alarm) === ne.value) || Y.value[0] || null), be = /* @__PURE__ */ F(""), Re = /* @__PURE__ */ F(""), Se = x(() => Y.value.find((ee) => bt(ee.alarm) === (be.value || Re.value)) || Ce.value);
    function Le(ee) {
      var V;
      if (!ee || ee.eq.plant !== f.value.id) return;
      const B = (V = g.value.nodes[ee.eq.equipmentId]) == null ? void 0 : V.unit_group_id;
      B && (G.value = B);
    }
    async function je(ee) {
      ee && (ne.value = bt(ee.alarm), s.selectAlarmContext(ee.alarm), f.value.id !== ee.eq.plant && await pe(ee.eq.plant), Le(ee), un.value = "공정");
    }
    const ze = [["HIGH", "High", "#e5534b"], ["MEDIUM", "Medium", "#e8a33d"], ["LOW", "Low", "#3ecf8e"], ["OTHER", "미분류", "#8e8e93"]], Je = x(() => {
      var B;
      if (!b.value) return [{ key: "NONE", label: "알람 미연결", count: M.value.length, color: "light-dark(rgb(0 0 0 / .14), rgb(255 255 255 / .2))" }];
      const ee = { HIGH: 0, MEDIUM: 0, LOW: 0, OTHER: 0, NONE: 0 };
      for (const V of M.value) {
        if (!V.open.length) {
          ee.NONE++;
          continue;
        }
        ee[((B = ze[Math.min(...V.open.map(r))]) == null ? void 0 : B[0]) || "OTHER"]++;
      }
      return [
        ...ze.filter(([V]) => V !== "OTHER" || ee.OTHER).map(([V, he, te]) => ({ key: V, label: he, count: ee[V], color: te })),
        { key: "NONE", label: "알람 없음", count: ee.NONE, color: "light-dark(rgb(0 0 0 / .14), rgb(255 255 255 / .2))" }
      ];
    }), ot = x(() => i.status === "error" ? ka(i.error) : null), yt = x(() => {
      const ee = X.value.filter((B) => B.status === "CLEARED").length;
      return [{ key: "OPEN", label: "진행 중", count: X.value.length - ee, color: "#2f6fed" }, { key: "CLEARED", label: "해소", count: ee, color: "#3ecf8e" }];
    }), pt = /* @__PURE__ */ F(null);
    let mt = !1, on = "";
    async function it() {
      let ee;
      try {
        const B = await Lw();
        pt.value = B, mt = !B, ee = B ? "completed" : "not_deployed";
      } catch (B) {
        ee = `failed status=${B.status ?? "-"} error_type=${B.name}`;
      }
      ee !== on && (on = ee, console[ee.startsWith("failed") ? "warn" : "info"](`[team-handlings] load ${ee}`));
    }
    const at = [["IN_PROGRESS", "PROGRESS", "#2f6fed"], ["COMPLETED", "DONE", "#3ecf8e"], ["IGNORED", "IGNORED", "#e8a33d"]], Rt = x(() => {
      if (!pt.value) return null;
      const ee = Date.now() - Jo * 864e5, B = new Set(M.value.map((he) => he.eq.equipmentKey)), V = pt.value.filter((he) => B.has(he.equipment_id) && Date.parse(he.updated_at) >= ee);
      return at.map(([he, te, we]) => ({
        key: te,
        label: te === "DONE" ? "알람 대응 완료" : Fl(te),
        color: we,
        count: V.filter((ut) => ut.handling_status === he).length
      }));
    }), H = x(() => {
      if (!pt.value) {
        const he = X.value.filter((we) => we.plant.toUpperCase() === f.value.id), te = he.filter((we) => we.status === "CLEARED").length;
        return [{ key: "PROGRESS", label: "진행 중", count: he.length - te }, { key: "DONE", label: "해소", count: te }];
      }
      const ee = Date.now() - Jo * 864e5, B = new Set(z.value.map((he) => he.eq.equipmentKey)), V = pt.value.filter((he) => B.has(he.equipment_id) && Date.parse(he.updated_at) >= ee);
      return at.map(([he, te]) => ({
        key: te,
        label: te === "DONE" ? "알람 대응 완료" : Fl(te),
        count: V.filter((we) => we.handling_status === he).length
      }));
    }), Z = x(() => k(`${f.value.id} 알람 대응 현황`, H.value, `${f.value.id} 알람 대응 기록 없음`)), Ye = x(() => {
      var ee;
      return ((ee = Rt.value) == null ? void 0 : ee.reduce((B, V) => B + V.count, 0)) ?? 0;
    }), lt = x(() => X.value.length ? Math.round(yt.value[1].count / X.value.length * 100) : "—");
    Ae(se, (ee) => {
      me == null || me.disconnect(), ee && (me = new ResizeObserver(([B]) => {
        B.contentRect.width && (ue.value = B.contentRect.width);
      }), me.observe(ee));
    }, { flush: "post" });
    let ve;
    function Ze() {
      a.start(), i.start({ includeHistory: !0, allPages: !0 }), mt = !1, it(), clearInterval(ve), ve = setInterval(() => {
        document.hidden || (s.refresh(), i.refresh(), mt || it());
      }, 3e4);
    }
    function wt() {
      clearInterval(ve), a.stop(), i.stop();
    }
    function Qt() {
      a.stop(), a.start();
    }
    function ln() {
      i.stop(), i.start({ includeHistory: !0, allPages: !0 });
    }
    It(Ze), Os(Ze), xr(wt), Jt(() => {
      me == null || me.disconnect(), wt();
    });
    const un = /* @__PURE__ */ F("공정"), Lt = /* @__PURE__ */ F(1), ur = ["총 설비 상태", "총 알람 현황"];
    return (ee, B) => {
      var he;
      const V = Ja("RouterLink");
      return v(), S("main", {
        class: "control-board",
        "data-view": un.value,
        "data-chat-screen-summary": U.value || !b.value ? `대시보드 · ${J.value}` : T.value ? h(uh)(`대시보드 · ${f.value.id} 우선순위 목록`, Y.value.map((te) => te.alarm)) : `대시보드 · ${f.value.id} 활성 알람 수신 대기 중입니다.`
      }, [
        h(s).refreshError ? (v(), S("small", TP, $(h(s).refreshError), 1)) : fe("", !0),
        m("section", {
          class: "alarm-focus",
          "aria-label": f.value.id + " 우선순위 알람"
        }, [
          m("div", MP, [
            m("header", null, [
              m("h2", null, $(f.value.id) + " 우선순위 알람", 1),
              b.value ? (v(), S("small", OP, $(Y.value.length) + "건", 1)) : fe("", !0),
              m("span", {
                class: Ge(["conn", O.value.tone]),
                role: "status",
                "aria-label": O.value.label,
                title: O.value.label
              }, $(O.value.tone === "live" ? "" : O.value.label), 11, $P)
            ]),
            U.value ? (v(), S("div", DP, [
              m("b", null, $(U.value.title), 1),
              m("p", null, $(U.value.message), 1),
              U.value.canRetry ? (v(), S("button", {
                key: 0,
                type: "button",
                onClick: Qt
              }, "다시 시도")) : fe("", !0)
            ])) : b.value ? T.value ? Y.value.length ? (v(), S(ce, { key: 4 }, [
              m("ol", FP, [
                (v(!0), S(ce, null, De(Y.value, (te, we) => {
                  var ut;
                  return v(), S("li", {
                    key: h(bt)(te.alarm)
                  }, [
                    m("button", {
                      "aria-pressed": Ce.value && h(bt)(Ce.value.alarm) === h(bt)(te.alarm),
                      title: te.eq.name ? `${te.eq.name} (${te.eq.equipmentId})` : te.eq.equipmentId,
                      onPointerenter: (At) => At.pointerType !== "touch" && (be.value = h(bt)(te.alarm)),
                      onPointerleave: B[0] || (B[0] = (At) => be.value = ""),
                      onFocus: (At) => Re.value = h(bt)(te.alarm),
                      onBlur: B[1] || (B[1] = (At) => Re.value = ""),
                      onClick: (At) => je(te)
                    }, [
                      m("b", VP, $(we + 1), 1),
                      m("span", UP, [
                        m("strong", GP, [
                          qe($(q(te.eq)), 1),
                          te.eq.name ? (v(), S("span", HP, "(" + $(te.eq.equipmentId) + ")", 1)) : fe("", !0)
                        ]),
                        m("span", {
                          class: "alarm-rank__cause",
                          title: h(Nl)(te.alarm)
                        }, "– " + $(h(Nl)(te.alarm)), 9, jP)
                      ]),
                      m("em", {
                        class: "alarm-rank__grade",
                        "data-priority": te.alarm.priority || "NONE",
                        "aria-label": `대응 우선순위 ${h(Bl)(te.alarm)}`
                      }, $(h(Bl)(te.alarm)), 9, zP),
                      m("span", KP, [
                        m("span", WP, [
                          B[3] || (B[3] = m("span", { class: "sr-only" }, "AE 우선순위 점수 ", -1)),
                          E.value && h(Aa)(te.alarm) && ((ut = h(sr)(te.alarm)) == null ? void 0 : ut.isNew) === !1 ? (v(), S("i", XP, "기존 ")) : fe("", !0),
                          qe($(h(Aw)(te.alarm, h(sr)(te.alarm))), 1),
                          B[4] || (B[4] = m("i", null, "점", -1)),
                          te.count > 1 ? (v(), S("small", YP, $(h(Rw)(te.count)), 1)) : fe("", !0)
                        ]),
                        m("time", {
                          datetime: te.alarm.occurred_at
                        }, $(h(xs)(te.alarm.occurred_at)), 9, ZP)
                      ])
                    ], 40, LP)
                  ]);
                }), 128))
              ]),
              m("div", JP, [
                Ce.value ? (v(), ye(V, {
                  key: 0,
                  class: "rank-detail rank-equip",
                  to: W(Ce.value.eq)
                }, {
                  default: re(() => [...B[5] || (B[5] = [
                    qe("설비 현황", -1),
                    m("span", { "aria-hidden": "true" }, "↗", -1)
                  ])]),
                  _: 1
                }, 8, ["to"])) : fe("", !0),
                Ce.value ? (v(), ye(V, {
                  key: 1,
                  class: "rank-detail",
                  to: { name: "live-alarm-detail", params: { plant: Ce.value.alarm.plant, alarmId: Ce.value.alarm.alarm_id } }
                }, {
                  default: re(() => [
                    qe($(Ce.value.eq.equipmentId) + " 상세·대응", 1),
                    B[6] || (B[6] = m("span", { "aria-hidden": "true" }, "↗", -1))
                  ]),
                  _: 1
                }, 8, ["to"])) : fe("", !0)
              ])
            ], 64)) : (v(), S("p", NP, $(f.value.id) + "에 열린 알람이 없습니다.", 1)) : (v(), S("p", BP, $(f.value.id) + " 활성 알람 수신 대기", 1)) : (v(), S("p", qP, $(J.value), 1))
          ])
        ], 8, EP),
        Se.value ? (v(), ye(pS, {
          key: 1,
          alarm: Se.value.alarm,
          equipment: Se.value.eq,
          dataset: (he = h(s).snapshot) == null ? void 0 : he.datasetId
        }, null, 8, ["alarm", "equipment", "dataset"])) : (v(), S("section", QP, [
          m("p", ex, $(b.value ? "선택할 알람이 없습니다." : J.value), 1)
        ])),
        m("nav", tx, [
          (v(), S(ce, null, De(["공정", "현황"], (te) => m("button", {
            key: te,
            "aria-pressed": un.value === te,
            onClick: (we) => un.value = te
          }, $(te), 9, nx)), 64))
        ]),
        m("div", rx, [
          m("section", sx, [
            (v(!0), S(ce, null, De(h(ps), (te) => (v(), S("button", {
              key: te.id,
              "aria-pressed": te.id === f.value.id,
              title: te.name,
              onClick: (we) => pe(te.id)
            }, [
              m("span", ax, $(te.id), 1),
              m("span", ox, $(te.name), 1),
              m("small", {
                class: "model-count",
                title: "3D 설비 " + y(te.id) + "대"
              }, $(y(te.id)) + "대", 9, lx),
              m("span", {
                class: Ge(["plant-alarm-count", { active: h(a).hasPlant(te.id) && _e(te.id) > 0 }]),
                "aria-label": h(a).hasPlant(te.id) ? `활성 알람 ${_e(te.id)}건` : "알람 집계 미연결"
              }, $(h(a).hasPlant(te.id) ? _e(te.id) : "—"), 11, ux)
            ], 8, ix))), 128))
          ]),
          m("section", {
            ref_key: "diagram",
            ref: se,
            class: "flow-sheet pfd-sheet"
          }, [
            m("h2", cx, $(f.value.id) + " 공정 흐름도", 1),
            m("header", dx, [
              m("div", fx, [
                B[7] || (B[7] = m("span", {
                  class: "pfd-bar-name",
                  "aria-hidden": "true"
                }, "알람", -1)),
                m("div", {
                  class: "pfd-alarms",
                  role: "img",
                  "aria-label": D.value,
                  title: ae.value.some((te) => te.count) ? `${f.value.id} 열린 알람` : D.value,
                  "data-tip-rows": ""
                }, [
                  (v(!0), S(ce, null, De(ae.value, (te) => (v(), S("i", {
                    key: te.key,
                    class: Ge({ zero: !te.count }),
                    "data-priority": te.key,
                    "data-tip-label": te.count ? te.label : null,
                    "data-tip-value": `${te.count}건`,
                    style: Ct({ flexGrow: te.count })
                  }, null, 14, mx))), 128))
                ], 8, px),
                B[8] || (B[8] = m("span", {
                  class: "pfd-bar-name",
                  "aria-hidden": "true"
                }, "대응", -1)),
                m("div", {
                  class: "pfd-alarms",
                  role: "img",
                  "aria-label": Z.value,
                  title: H.value.some((te) => te.count) ? `${f.value.id} 알람 대응 현황` : Z.value,
                  "data-tip-rows": ""
                }, [
                  (v(!0), S(ce, null, De(H.value, (te) => (v(), S("i", {
                    key: te.key,
                    class: Ge({ zero: !te.count }),
                    "data-handling": te.key,
                    "data-tip-label": te.count ? te.label : null,
                    "data-tip-value": `${te.count}건`,
                    style: Ct({ flexGrow: te.count })
                  }, null, 14, vx))), 128))
                ], 8, hx)
              ]),
              oe(h(Kt), {
                modelValue: G.value,
                "onUpdate:modelValue": B[2] || (B[2] = (te) => G.value = te),
                class: "pfd-route",
                "aria-label": "Unit Group",
                options: A.value
              }, null, 8, ["modelValue", "options"])
            ]),
            m("div", gx, [
              oe(gP, {
                plant: f.value.id,
                topology: g.value,
                group: w.value,
                "group-extra": C.value,
                ready: T.value,
                "node-state": Ne,
                "flow-state": Me,
                severity: (te) => h(Ew)(Be.value.get(te)),
                "alarm-count": (te) => T.value ? de(te) : 0,
                label: le,
                link: L
              }, null, 8, ["plant", "topology", "group", "group-extra", "ready", "severity", "alarm-count"])
            ]),
            B[9] || (B[9] = m("div", {
              class: "flow-legend",
              role: "group",
              "aria-label": "배관 범례"
            }, [
              m("span", null, [
                m("i", { "data-flow": "normal" }),
                qe("정상")
              ]),
              m("span", null, [
                m("i", { "data-flow": "outlet" }),
                qe("알람 발생")
              ]),
              m("span", null, [
                m("i", { "data-flow": "downstream" }),
                qe("알람 영향")
              ]),
              m("span", null, [
                m("i", { "data-flow": "unknown" }),
                qe("미확인")
              ])
            ], -1))
          ], 512)
        ]),
        m("nav", yx, [
          (v(), S(ce, null, De(ur, (te, we) => m("button", {
            key: te,
            "aria-pressed": Lt.value === we,
            onClick: (ut) => Lt.value = we
          }, $(te), 9, bx)), 64))
        ]),
        m("div", _x, [
          m("section", {
            class: Ge(["metric", { chosen: Lt.value === 0 }])
          }, [
            m("h2", null, $(ur[0]), 1),
            oe(Qo, {
              label: "총 설비 상태",
              segments: Je.value,
              "center-value": M.value.length,
              unit: "대",
              "center-label": "전체 설비"
            }, null, 8, ["segments", "center-value"])
          ], 2),
          m("section", {
            class: Ge(["metric", { chosen: Lt.value === 1 }])
          }, [
            m("h2", null, $(ur[1]), 1),
            Rt.value ? (v(), ye(Qo, {
              key: 0,
              label: "총 알람 현황",
              segments: Rt.value,
              "center-value": Ye.value,
              unit: "건",
              "center-label": `최근 ${h(Jo)}일`
            }, null, 8, ["segments", "center-value", "center-label"])) : ot.value ? (v(), S("div", Ix, [
              B[10] || (B[10] = m("b", null, "알람 이력을 불러오지 못했습니다.", -1)),
              ot.value.canRetry ? (v(), S("button", {
                key: 0,
                type: "button",
                onClick: ln
              }, "다시 불러오기")) : fe("", !0)
            ])) : h(i).status !== "ready" ? (v(), S("p", wx, "알람 이력 조회 대기")) : (v(), ye(Qo, {
              key: 3,
              label: "총 알람 현황",
              segments: yt.value,
              "center-value": lt.value,
              unit: X.value.length ? "%" : "",
              "center-label": "해소율",
              caption: X.value.length ? "" : "이 기간에 발생한 알람이 없습니다."
            }, null, 8, ["segments", "center-value", "unit", "caption"]))
          ], 2)
        ])
      ], 8, RP);
    };
  }
}, Ed = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Md = xm, ph = (e, t) => (n) => {
  var r;
  if ((t == null ? void 0 : t.variants) == null) return Md(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
  const { variants: s, defaultVariants: i } = t, a = Object.keys(s).map((u) => {
    const c = n == null ? void 0 : n[u], d = i == null ? void 0 : i[u];
    if (c === null) return null;
    const f = Ed(c) || Ed(d);
    return s[u][f];
  }), o = n && Object.entries(n).reduce((u, c) => {
    let [d, f] = c;
    return f === void 0 || (u[d] = f), u;
  }, {}), l = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((u, c) => {
    let { class: d, className: f, ...p } = c;
    return Object.entries(p).every((y) => {
      let [g, b] = y;
      return Array.isArray(b) ? b.includes({
        ...i,
        ...o
      }[g]) : {
        ...i,
        ...o
      }[g] === b;
    }) ? [
      ...u,
      d,
      f
    ] : u;
  }, []);
  return Md(e, a, l, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
}, _r = {
  __name: "Button",
  props: {
    as: { type: [String, Object], default: "button" },
    asChild: Boolean,
    variant: String,
    size: String,
    class: [String, Object, Array]
  },
  setup(e) {
    const t = e;
    return (n, r) => (v(), ye(h(vt), {
      "data-slot": "button",
      "data-variant": e.variant,
      "data-size": e.size,
      as: e.as,
      "as-child": e.asChild,
      class: Ge(h(Ss)(h(xx)({ variant: e.variant, size: e.size }), t.class))
    }, {
      default: re(() => [
        Oe(n.$slots, "default")
      ]),
      _: 3
    }, 8, ["data-variant", "data-size", "as", "as-child", "class"]));
  }
}, xx = ph(
  "ui:inline-flex ui:items-center ui:justify-center ui:gap-2 ui:whitespace-nowrap ui:rounded-md ui:text-sm ui:font-medium ui:transition-all ui:disabled:pointer-events-none ui:disabled:opacity-50 ui:[&_svg]:pointer-events-none ui:[&_svg:not([class*='size-'])]:size-4 ui:shrink-0 ui:[&_svg]:shrink-0 ui:outline-none ui:focus-visible:border-ring ui:focus-visible:ring-ring/50 ui:focus-visible:ring-3 ui:aria-invalid:ring-destructive/20 ui:dark:aria-invalid:ring-destructive/40 ui:aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "ui:bg-primary ui:text-primary-foreground ui:hover:bg-primary/90",
        destructive: "ui:bg-destructive ui:text-white ui:hover:bg-destructive/90 ui:focus-visible:ring-destructive/20 ui:dark:focus-visible:ring-destructive/40 ui:dark:bg-destructive/60",
        outline: "ui:border ui:bg-background ui:shadow-xs ui:hover:bg-accent ui:hover:text-accent-foreground ui:dark:bg-input/30 ui:dark:border-input ui:dark:hover:bg-input/50",
        secondary: "ui:bg-secondary ui:text-secondary-foreground ui:hover:bg-secondary/80",
        ghost: "ui:hover:bg-accent ui:hover:text-accent-foreground ui:dark:hover:bg-accent/50",
        link: "ui:text-primary ui:underline-offset-4 ui:hover:underline"
      },
      size: {
        default: "ui:h-9 ui:px-4 ui:py-2 ui:has-[>svg]:px-3",
        xs: "ui:h-6 ui:gap-1 ui:rounded-md ui:px-2 ui:text-xs ui:has-[>svg]:px-1.5 ui:[&_svg:not([class*='size-'])]:size-3",
        sm: "ui:h-8 ui:rounded-md ui:gap-1.5 ui:px-3 ui:has-[>svg]:px-2.5",
        lg: "ui:h-10 ui:rounded-md ui:px-6 ui:has-[>svg]:px-4",
        icon: "ui:size-9",
        "icon-xs": "ui:size-6 ui:rounded-md ui:[&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "ui:size-8",
        "icon-lg": "ui:size-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
), Cx = ["role", "aria-busy", "data-kind"], kx = {
  key: 0,
  class: "alarm-state__skeleton",
  "aria-hidden": "true"
}, Ax = {
  key: 1,
  class: "empty-orb",
  "aria-hidden": "true"
}, Rx = { class: "alarm-state__title" }, Tx = {
  key: 2,
  class: "alarm-state__message"
}, Ex = {
  key: 3,
  class: "alarm-state__detail"
}, Mx = {
  key: 4,
  class: "alarm-state__actions"
}, Ox = {
  __name: "AlarmListState",
  props: { state: { type: String, required: !0 }, error: { type: [Error, Object], default: null } },
  emits: ["retry", "reset"],
  setup(e) {
    const t = e, n = xi(), r = x(() => t.state === "error" ? ka(t.error) : null), s = x(() => r.value || (Object.hasOwn(Yo, t.state) ? Yo[t.state] : Yo.empty));
    return (i, a) => {
      var o, l, u, c, d, f;
      return v(), S("div", {
        class: Ge(["alarm-state", `alarm-state--${e.state}`]),
        role: e.state === "error" ? "alert" : "status",
        "aria-busy": e.state === "loading" ? "true" : void 0,
        "data-kind": (o = r.value) == null ? void 0 : o.kind
      }, [
        e.state === "loading" ? (v(), S("div", kx, [...a[3] || (a[3] = [
          m("span", null, null, -1),
          m("span", null, null, -1),
          m("span", null, null, -1)
        ])])) : fe("", !0),
        e.state === "empty" || e.state === "pending" ? (v(), S("span", Ax, [
          oe(_t, {
            name: e.state === "empty" ? "check" : "clock",
            size: 18
          }, null, 8, ["name"])
        ])) : fe("", !0),
        m("strong", Rx, $(s.value.title), 1),
        s.value.message ? (v(), S("p", Tx, $(s.value.message), 1)) : fe("", !0),
        (l = r.value) != null && l.detail ? (v(), S("p", Ex, $(r.value.detail), 1)) : fe("", !0),
        (u = r.value) != null && u.canRetry || ((c = r.value) == null ? void 0 : c.kind) === "unauthenticated" || e.state === "pending" ? (v(), S("div", Mx, [
          (d = r.value) != null && d.canRetry ? (v(), S("button", {
            key: 0,
            type: "button",
            class: "alarm-state__button primary",
            onClick: a[0] || (a[0] = (p) => i.$emit("retry"))
          }, "다시 시도")) : fe("", !0),
          ((f = r.value) == null ? void 0 : f.kind) === "unauthenticated" ? (v(), ye(h(Ts), {
            key: 1,
            class: "alarm-state__button primary",
            to: { path: "/login", query: { redirect: h(n).fullPath } }
          }, {
            default: re(() => [...a[4] || (a[4] = [
              qe("다시 로그인", -1)
            ])]),
            _: 1
          }, 8, ["to"])) : fe("", !0),
          e.state === "pending" ? (v(), S(ce, { key: 2 }, [
            m("button", {
              type: "button",
              class: "alarm-state__button primary",
              onClick: a[1] || (a[1] = (p) => i.$emit("retry"))
            }, "다시 조회"),
            m("button", {
              type: "button",
              class: "alarm-state__button",
              onClick: a[2] || (a[2] = (p) => i.$emit("reset"))
            }, "필터 초기화")
          ], 64)) : fe("", !0)
        ])) : fe("", !0)
      ], 10, Cx);
    };
  }
}, $x = /* @__PURE__ */ Ft(Ox, [["__scopeId", "data-v-57e44fc3"]]), Dx = ["data-status"], qx = { class: "alarm-item__level" }, Bx = ["data-priority"], Nx = ["aria-label"], Fx = {
  key: 0,
  class: "alarm-item__score"
}, Lx = ["title", "aria-label"], Vx = { key: 0 }, Ux = ["title"], Gx = {
  key: 0,
  class: "alarm-item__new",
  role: "img",
  "aria-label": "새 알람",
  title: "새 알람"
}, Hx = { class: "alarm-item__name" }, jx = {
  key: 0,
  class: "alarm-item__sub"
}, zx = {
  key: 1,
  class: "alarm-item__cleared"
}, Kx = { class: "alarm-item__info" }, Wx = ["title"], Xx = { class: "alarm-item__time" }, Yx = {
  key: 0,
  class: "alarm-item__occurred"
}, Zx = { key: 1 }, Jx = { key: 2 }, Qx = {
  key: 0,
  class: "alarm-item__state"
}, eC = ["data-state"], tC = ["title"], nC = {
  key: 1,
  class: "alarm-item__count"
}, rC = ["aria-expanded", "aria-label"], sC = {
  __name: "AlarmEventItem",
  props: {
    alarm: { type: Object, required: !0 },
    showCount: { type: Boolean, default: !1 },
    state: { type: Object, default: null },
    detail: { type: Object, default: null },
    expanded: { type: Boolean, default: !1 },
    cleared: { type: Boolean, default: !1 },
    legacyMark: { type: Boolean, default: !1 },
    name: { type: String, default: "" },
    fresh: { type: Boolean, default: !1 }
  },
  emits: ["toggle", "select-detail"],
  setup(e, { emit: t }) {
    const n = e, r = t, s = Ds();
    function i(l) {
      var u, c;
      !n.detail || l.target.closest("a,button") || (c = (u = window.getSelection) == null ? void 0 : u.call(window)) != null && c.toString() || (r("select-detail"), s.push(n.detail));
    }
    const a = (l) => l && { ...l, date: l.date.slice(2) }, o = x(() => {
      const l = n.alarm, u = uw(l.plant), c = Bl(l), d = ra(n.name), f = d || l.equip_id || "", p = [u, d ? l.equip_id : ""].filter(Boolean).join(" · "), y = [u, n.name, l.equip_id && `(${l.equip_id})`].filter(Boolean).join(" ");
      return {
        equip: [u, l.equip_id].filter(Boolean).join(" · "),
        head: f,
        sub: p,
        title: y,
        priority: c,
        unclassified: c === "미분류",
        score: sr(l),
        count: dw(l),
        summary: Nl(l),
        hint: Sw(l),
        occurred: a(mw(l.occurred_at)),
        resolved: xs(l.cleared_at)
      };
    });
    return (l, u) => {
      var c;
      return v(), S("article", {
        class: Ge(["alarm-item", { expanded: e.expanded, "is-new": e.fresh }]),
        "data-status": e.alarm.status
      }, [
        m("div", {
          class: Ge(["alarm-item__row", { clickable: e.detail }]),
          onClick: i
        }, [
          m("div", qx, [
            m("div", {
              class: "alarm-item__badge",
              "data-priority": o.value.unclassified ? "NONE" : e.alarm.priority
            }, [
              m("strong", {
                class: "alarm-item__priority",
                "aria-label": `대응 우선순위 ${o.value.priority}`
              }, $(o.value.priority), 9, Nx),
              o.value.unclassified ? (v(), S("span", Fx, [...u[2] || (u[2] = [
                qe("00", -1),
                m("small", null, "점", -1)
              ])])) : o.value.score ? (v(), S("span", {
                key: 1,
                class: "alarm-item__score",
                title: `AE 우선순위 ${o.value.score.value}점`,
                "aria-label": `AE 우선순위 ${o.value.score.value}점`
              }, [
                e.legacyMark && !o.value.score.isNew ? (v(), S("small", Vx, "기존 ")) : fe("", !0),
                qe($(o.value.score.value), 1),
                u[3] || (u[3] = m("small", null, "점", -1))
              ], 8, Lx)) : fe("", !0)
            ], 8, Bx)
          ]),
          m("p", {
            class: "alarm-item__equip",
            title: o.value.title
          }, [
            (v(), ye($s(e.detail ? h(Ts) : "span"), Xe({
              class: "alarm-item__link",
              onClick: u[0] || (u[0] = (d) => e.detail && !d.ctrlKey && !d.metaKey && !d.shiftKey && !d.altKey && r("select-detail"))
            }, e.detail ? { to: e.detail, "aria-label": `${o.value.equip} 알람 상세` } : {}), {
              default: re(() => {
                var d;
                return [
                  ((d = e.state) == null ? void 0 : d.key) === "NONE" ? (v(), S("span", Gx)) : fe("", !0),
                  m("span", Hx, $(o.value.head), 1)
                ];
              }),
              _: 1
            }, 16)),
            o.value.sub ? (v(), S("small", jx, $(o.value.sub), 1)) : fe("", !0),
            e.cleared && !(e.alarm.status === "CLEARED" && ((c = e.state) == null ? void 0 : c.key) === "PROGRESS") ? (v(), S("span", zx, "해제됨")) : fe("", !0)
          ], 8, Ux),
          m("div", Kx, [
            m("p", {
              class: "alarm-item__cause",
              title: [o.value.summary, o.value.hint].filter(Boolean).join(`
`)
            }, $(o.value.summary), 9, Wx)
          ]),
          m("p", Xx, [
            o.value.occurred ? (v(), S("span", Yx, [
              u[4] || (u[4] = m("span", { class: "alarm-item__when" }, "발생 ", -1)),
              m("b", null, $(o.value.occurred.time), 1)
            ])) : fe("", !0),
            o.value.occurred ? (v(), S("small", Zx, $(o.value.occurred.date), 1)) : fe("", !0),
            o.value.resolved ? (v(), S("span", Jx, "해소 " + $(o.value.resolved), 1)) : fe("", !0)
          ]),
          e.state ? (v(), S("p", Qx, [
            m("span", {
              "data-state": e.state.key
            }, [
              e.state.key === "PROGRESS" ? (v(), ye(_t, {
                key: 0,
                name: "lock",
                size: 13,
                "aria-hidden": "true"
              })) : fe("", !0),
              qe($(e.state.label), 1)
            ], 8, eC),
            e.state.owner && e.state.key !== "NONE" ? (v(), S("small", {
              key: 0,
              class: "alarm-item__owner",
              title: `기록한 사람 ${e.state.owner}`
            }, $(e.state.owner), 9, tC)) : fe("", !0)
          ])) : fe("", !0),
          e.showCount ? (v(), S("p", nC, [
            m("button", {
              type: "button",
              class: "alarm-item__tags",
              "aria-expanded": e.expanded,
              "aria-label": `이상 태그 ${o.value.count}개 ${e.expanded ? "접기" : "펼치기"}`,
              title: "이상 태그 목록 보기",
              onClick: u[1] || (u[1] = (d) => l.$emit("toggle"))
            }, [
              m("b", null, $(o.value.count), 1),
              u[5] || (u[5] = m("svg", {
                viewBox: "0 0 16 16",
                width: "14",
                height: "14",
                "aria-hidden": "true"
              }, [
                m("path", {
                  d: "m4 6 4 4 4-4",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.6",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ], -1))
            ], 8, rC)
          ])) : fe("", !0)
        ], 2)
      ], 10, Dx);
    };
  }
}, iC = /* @__PURE__ */ Ft(sC, [["__scopeId", "data-v-ac5ecf40"]]), Ll = {
  __name: "Badge",
  props: {
    as: { type: [String, Object], default: "span" },
    asChild: Boolean,
    variant: String,
    class: [String, Object, Array]
  },
  setup(e) {
    const t = e;
    return (n, r) => (v(), ye(h(vt), {
      "data-slot": "badge",
      "data-variant": e.variant,
      class: Ge(h(Ss)(h(aC)({ variant: e.variant }), t.class)),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: re(() => [
        Oe(n.$slots, "default")
      ]),
      _: 3
    }, 8, ["data-variant", "class", "as", "as-child"]));
  }
}, aC = ph(
  "ui:inline-flex ui:items-center ui:justify-center ui:rounded-full ui:border ui:px-2 ui:py-0.5 ui:text-xs ui:font-medium ui:w-fit ui:whitespace-nowrap ui:shrink-0 ui:[&>svg]:size-3 ui:gap-1 ui:[&>svg]:pointer-events-none ui:focus-visible:border-ring ui:focus-visible:ring-ring/50 ui:focus-visible:ring-3 ui:aria-invalid:ring-destructive/20 ui:dark:aria-invalid:ring-destructive/40 ui:aria-invalid:border-destructive ui:transition-[color,box-shadow] ui:overflow-hidden",
  {
    variants: {
      variant: {
        default: "ui:border-transparent ui:bg-primary ui:text-primary-foreground ui:[a&]:hover:bg-primary/90",
        secondary: "ui:border-transparent ui:bg-secondary ui:text-secondary-foreground ui:[a&]:hover:bg-secondary/90",
        destructive: "ui:border-transparent ui:bg-destructive ui:text-white ui:[a&]:hover:bg-destructive/90 ui:focus-visible:ring-destructive/20 ui:dark:focus-visible:ring-destructive/40 ui:dark:bg-destructive/60",
        outline: "ui:text-foreground ui:[a&]:hover:bg-accent ui:[a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
), oC = {
  __name: "AlarmConnectionBadge",
  props: { status: { type: String, default: "connecting" } },
  setup(e) {
    const t = e, n = x(() => Xm(t.status));
    return (r, s) => (v(), ye(h(Ll), {
      variant: "outline",
      class: Ge(["alarm-conn", `alarm-conn--${n.value.tone}`]),
      role: "status",
      "aria-label": n.value.label,
      title: n.value.label
    }, {
      default: re(() => [
        qe($(n.value.tone === "live" ? "" : n.value.label), 1)
      ]),
      _: 1
    }, 8, ["class", "aria-label", "title"]));
  }
}, lC = /* @__PURE__ */ Ft(oC, [["__scopeId", "data-v-fd431c0c"]]), Od = (e) => {
  var t;
  return (((t = sr(e)) == null ? void 0 : t.value) ?? 0) >= 1;
}, uC = (e, t) => t.filter((n) => e.plants.has(n.plant) && !e.keys.has(bt(n))).map(bt), cC = {
  class: "alarm-tags",
  "aria-label": "이상 태그 목록"
}, dC = { key: 0 }, fC = {
  key: 1,
  class: "alarm-tags__empty"
}, pC = {
  __name: "LiveAlarmTags",
  props: { alarm: { type: Object, required: !0 }, detail: { type: Object, default: null } },
  emits: ["select-tag"],
  setup(e, { emit: t }) {
    const n = e, r = t, s = (a) => n.detail && { ...n.detail, query: { ...n.detail.query, tag: a } }, i = x(() => {
      const a = /* @__PURE__ */ new Map();
      for (const o of Ms(n.alarm)) {
        const l = rh(n.alarm, o) || "이상 탐지";
        a.has(l) || a.set(l, []), a.get(l).push(o);
      }
      return [...a];
    });
    return (a, o) => (v(), S("section", cC, [
      i.value.length ? (v(), S("dl", dC, [
        (v(!0), S(ce, null, De(i.value, ([l, u]) => (v(), S("div", { key: l }, [
          m("dt", null, $(l), 1),
          m("dd", null, [
            (v(!0), S(ce, null, De(u, (c) => (v(), ye($s(e.detail ? h(Ts) : "button"), Xe({
              key: c,
              class: "alarm-tags__chip"
            }, { ref_for: !0 }, e.detail ? { to: s(c), "aria-label": `${c} ${l} 상세 보기` } : { type: "button", "aria-label": `${c} 센서 선택` }, {
              onClick: (d) => r("select-tag", c)
            }), {
              default: re(() => [
                qe($(c), 1)
              ]),
              _: 2
            }, 1040, ["onClick"]))), 128))
          ])
        ]))), 128))
      ])) : (v(), S("p", fC, "이상으로 잡힌 태그를 특정하지 못했습니다."))
    ]));
  }
}, mC = /* @__PURE__ */ Ft(pC, [["__scopeId", "data-v-56d8b031"]]), hC = (e) => [...new Map(e.map((t) => [t.displayEquipmentId || t.equipmentId, t])).entries()].map(([t, n]) => ({ id: t, plant: n.plant || n.zoneId || "", label: [n.plant || n.zoneId, t, n.name].filter(Boolean).join(" · ") })).sort((t, n) => t.label.localeCompare(n.label)), $d = (e) => String(e ?? "").toLowerCase().replace(/[\s·_-]/g, "");
function vC(e, t) {
  const n = $d(t);
  return n ? e.filter((r) => [
    r.name,
    r.equipmentId,
    r.displayEquipmentId,
    ...r.aliases || [],
    `${r.name}${r.displayEquipmentId}`,
    `${r.displayEquipmentId}${r.name}`
  ].some((s) => $d(s).includes(n))) : [];
}
const Ra = (e) => String(e.plant || e.zoneId || "").replace("ZONE-", ""), Dd = (e, t) => [...e.reduce((n, r) => n.set(t(r), (n.get(t(r)) || 0) + 1), /* @__PURE__ */ new Map())].filter(([n]) => n).map(([n, r]) => ({ value: n, count: r }));
function Ta(e, { plant: t = "", type: n = "", search: r = "" } = {}) {
  const s = e.filter((a) => !t || Ra(a) === t), i = r.trim() ? vC(s, r) : s;
  return {
    plants: Dd(e, Ra),
    types: Dd(s, (a) => a.type).sort((a, o) => o.count - a.count || a.value.localeCompare(o.value)),
    items: i.filter((a) => !n || a.type === n)
  };
}
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const gC = (e) => typeof e < "u";
function yC(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function bC(e, t, n, r = {}) {
  var s, i;
  const { clone: a = !1, passive: o = !1, eventName: l, deep: u = !1, defaultValue: c, shouldEmit: d } = r, f = hn(), p = n || (f == null ? void 0 : f.emit) || (f == null || (s = f.$emit) === null || s === void 0 ? void 0 : s.bind(f)) || (f == null || (i = f.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(f == null ? void 0 : f.proxy));
  let y = l;
  y = y || `update:${t.toString()}`;
  const g = (I) => a ? typeof a == "function" ? a(I) : yC(I) : I, b = () => gC(e[t]) ? g(e[t]) : c, P = (I) => {
    d ? d(I) && p(y, I) : p(y, I);
  };
  if (o) {
    const I = b(), R = /* @__PURE__ */ F(I);
    let T = !1;
    return Ae(() => e[t], (U) => {
      T || (T = !0, R.value = g(U), rt(() => T = !1));
    }), Ae(R, (U) => {
      !T && (U !== e[t] || u) && P(U);
    }, { deep: u }), R;
  } else return x({
    get() {
      return b();
    },
    set(I) {
      P(I);
    }
  });
}
const Mu = {
  __name: "Input",
  props: {
    modelValue: [String, Number],
    defaultValue: [String, Number],
    class: [String, Object, Array]
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, s = /* @__PURE__ */ bC(n, "modelValue", t, {
      passive: !0,
      defaultValue: n.defaultValue
    });
    return (i, a) => qf((v(), S("input", {
      "onUpdate:modelValue": a[0] || (a[0] = (o) => /* @__PURE__ */ We(s) ? s.value = o : null),
      "data-slot": "input",
      class: Ge(h(Ss)(
        "ui:file:text-foreground ui:placeholder:text-muted-foreground ui:selection:bg-primary ui:selection:text-primary-foreground ui:dark:bg-input/30 ui:border-input ui:h-9 ui:w-full ui:min-w-0 ui:rounded-md ui:border ui:bg-transparent ui:px-3 ui:py-1 ui:text-base ui:shadow-xs ui:transition-[color,box-shadow] ui:outline-none ui:file:inline-flex ui:file:h-7 ui:file:border-0 ui:file:bg-transparent ui:file:text-sm ui:file:font-medium ui:disabled:pointer-events-none ui:disabled:cursor-not-allowed ui:disabled:opacity-50 ui:md:text-sm",
        "ui:focus-visible:border-ring ui:focus-visible:ring-ring/50 ui:focus-visible:ring-3",
        "ui:aria-invalid:ring-destructive/20 ui:dark:aria-invalid:ring-destructive/40 ui:aria-invalid:border-destructive",
        n.class
      ))
    }, null, 2)), [
      [qg, h(s)]
    ]);
  }
}, _C = ["data-chat-screen-summary"], IC = {
  key: 0,
  class: "live-preview",
  role: "note"
}, wC = {
  class: "panel em-filters alarm-filters",
  "aria-label": "알람 조건"
}, SC = {
  key: 1,
  class: "panel alarm-table"
}, PC = { class: "alarm-table__bar" }, xC = {
  class: "live-count",
  role: "status",
  "aria-live": "polite"
}, CC = {
  key: 0,
  class: "sr-only"
}, kC = {
  key: 0,
  class: "live-notice",
  role: "alert"
}, AC = { class: "alarm-table__scroll" }, RC = {
  key: 0,
  class: "live-list",
  "aria-label": "진행 중인 알람"
}, TC = {
  key: 1,
  class: "alarm-table__empty"
}, EC = {
  class: "empty-orb",
  "aria-hidden": "true"
}, MC = {
  key: 2,
  role: "status"
}, OC = 2400, $C = {
  __name: "LiveAlarmsView",
  setup(e) {
    const t = xi(), n = Ds(), r = Ti(), s = Ri(), i = [], a = x(() => i.length > 0 && t.query.preview === "1"), o = (w) => n.replace({ query: Object.fromEntries(Object.entries({ ...t.query, ...w }).filter(([, C]) => C)) }), l = (w, C = (A) => A) => x({ get: () => C(String(t.query[w] || "")), set: (A) => o({ [w]: A || void 0 }) }), u = l("plant", (w) => w.toUpperCase()), c = l("equip_id"), d = l("status"), f = l("search"), p = x({
      get: () => bd.some((w) => w.key === t.query.sort) ? t.query.sort : "high",
      set: (w) => o({ sort: w === "high" ? void 0 : w })
    }), y = x(() => Ta(s.equipment).plants), g = x(() => hC(Ta(s.equipment, { plant: u.value }).items));
    function b(w) {
      o({ plant: w || void 0, equip_id: void 0 });
    }
    const P = x(() => !!(u.value || c.value || d.value || f.value || t.query.signal)), I = /* @__PURE__ */ F(!!f.value), R = /* @__PURE__ */ F(null);
    Ae(f, (w) => {
      w && (I.value = !0);
    });
    async function T() {
      var w, C;
      I.value = !0, await rt(), (C = (w = R.value) == null ? void 0 : w.querySelector("input")) == null || C.focus();
    }
    function U(w = !1) {
      w && (f.value = ""), (w || !f.value) && (I.value = !1);
    }
    const J = () => o({ plant: void 0, equip_id: void 0, status: void 0, search: void 0, signal: void 0 }), O = (w) => a.value ? $w(K(w)) : r.handling(w).key, M = (w) => ["DONE", "IGNORED"].includes(O(w)), z = x(() => {
      if (a.value) return i.filter(Od);
      const w = new Map(r.alarms.map((A) => [bt(A), A])), C = r.clearedAlarms;
      for (const [A, L] of Object.entries(C))
        O(L) === "PROGRESS" && !w.has(A) && w.set(A, L);
      for (const A of q.value.values()) {
        const L = Dw(A);
        A.reopened && L && !w.has(bt(L)) && !C[bt(L)] && w.set(bt(L), L);
      }
      return [...w.values()].filter((A) => Od(A) && !M(A));
    }), q = x(() => Ow(s.reports)), K = (w) => a.value ? q.value.get(w.alarm_id) : r.reportFor(w), Y = (w) => String(w ?? "").toLowerCase().replace(/[\s·_-]/g, ""), ie = x(() => {
      const w = Y(f.value), C = ci(z.value, { plant: u.value, equip_id: c.value }).filter((A) => {
        var L;
        return d.value && O(A) !== d.value || !lh(A, s.equipment, t.query.signal) ? !1 : w ? [A.equip_id, `${A.plant}_${A.equip_id}`, A.tag_id, A.alarm_id, (L = sa(A, s.equipment)) == null ? void 0 : L.name].some((W) => Y(W).includes(w)) : !0;
      });
      return Pw(C, p.value);
    }), ae = x(() => eh(ie.value)), k = /* @__PURE__ */ F(/* @__PURE__ */ new Set());
    function D(w) {
      const C = bt(w), A = new Set(k.value);
      A.delete(C) || A.add(C), k.value = A;
    }
    const E = x(() => ie.value.map((w) => ({ alarm: w, cleared: w.status === "CLEARED" })));
    function X(w) {
      a.value || s.selectAlarmContext(w);
    }
    function _e(w, C) {
      var W;
      if (a.value) return;
      const A = sa(w, s.equipment), L = A && ((W = _i([C], A.sensors)) == null ? void 0 : W.sensorId);
      A && L && s.selectContext(A.equipmentId, L, Nw(w) || {});
    }
    const de = (w) => ({
      name: "live-alarm-detail",
      params: { plant: w.plant, alarmId: w.alarm_id },
      query: t.query
    }), Be = (w) => {
      var A;
      const C = O(w);
      return { key: C, label: Mw(C, w), owner: a.value ? (A = K(w)) == null ? void 0 : A.author : r.handling(w).owner };
    }, Ie = x(() => E.value.length ? "list" : a.value ? z.value.length ? "list" : "empty" : r.status === "error" ? "error" : r.status !== "ready" ? "loading" : u.value && !r.hasPlant(u.value) ? r.error ? "error" : "pending" : r.error && !z.value.length ? "error" : z.value.length ? "list" : "empty"), Pe = /* @__PURE__ */ F(/* @__PURE__ */ new Set()), Ne = /* @__PURE__ */ new Set();
    let Me = { keys: /* @__PURE__ */ new Set(), plants: /* @__PURE__ */ new Set() };
    Ae(() => r.alarms, (w) => {
      if (a.value || r.status !== "ready") return;
      for (const A of uC(Me, w)) {
        Pe.value.add(A);
        const L = setTimeout(() => {
          Pe.value.delete(A), Ne.delete(L);
        }, OC);
        Ne.add(L);
      }
      const C = y.value.map((A) => A.value.toUpperCase()).filter(r.hasPlant);
      Me = { keys: new Set(w.map(bt)), plants: /* @__PURE__ */ new Set([...w.map((A) => A.plant), ...C]) };
    }, { immediate: !0 });
    const ke = x(() => E.value.filter((w) => Pe.value.has(bt(w.alarm))).length), G = x(() => !a.value && r.error ? ka(r.error) : null), ue = x(() => P.value ? `총 ${ie.value.length}건 (전체 ${z.value.length}건 중)` : `총 ${ie.value.length}건`);
    let se = !1;
    const xe = () => {
      a.value || se || (se = !0, r.start({ includeHandling: !0 }));
    };
    function _() {
      se && (se = !1, r.stop());
    }
    return It(xe), Os(xe), xr(_), Jt(() => {
      _(), Ne.forEach(clearTimeout);
    }), Ae(a, (w) => {
      w ? _() : xe();
    }), (w, C) => (v(), S("div", {
      class: "page alarm-list-page live-alarms-page",
      "data-chat-screen-summary": !a.value && h(r).status !== "ready" && !E.value.length ? "실시간 알람 목록을 아직 확인할 수 없습니다." : h(uh)(a.value ? "실시간 알람 미리보기" : "실시간 알람 목록", E.value.map((A) => A.alarm))
    }, [
      C[16] || (C[16] = m("h1", { class: "sr-title" }, "실시간 알람", -1)),
      a.value ? (v(), S("p", IC, "개발용 알람 미리보기 · mode: mock")) : fe("", !0),
      m("section", wC, [
        m("label", null, [
          C[9] || (C[9] = qe("공장", -1)),
          oe(h(Kt), {
            "model-value": h(u),
            "aria-label": "공장",
            options: [{ value: "", label: "전체" }, ...y.value.map((A) => ({ value: A.value, label: A.value }))],
            "onUpdate:modelValue": b
          }, null, 8, ["model-value", "options"])
        ]),
        m("label", null, [
          C[10] || (C[10] = qe("설비", -1)),
          oe(h(Kt), {
            modelValue: h(c),
            "onUpdate:modelValue": C[0] || (C[0] = (A) => /* @__PURE__ */ We(c) ? c.value = A : null),
            "aria-label": "설비",
            options: [{ value: "", label: "전체" }, ...g.value.map((A) => ({ value: A.id, label: h(u) && A.plant ? A.label.slice(A.plant.length + 3) : A.label }))]
          }, null, 8, ["modelValue", "options"])
        ]),
        m("label", null, [
          C[11] || (C[11] = qe("처리 상태", -1)),
          oe(h(Kt), {
            modelValue: h(d),
            "onUpdate:modelValue": C[1] || (C[1] = (A) => /* @__PURE__ */ We(d) ? d.value = A : null),
            "aria-label": "처리 상태",
            options: [{ value: "", label: "전체" }, ...h(ah).filter((A) => ["NONE", "PROGRESS"].includes(A.key)).map((A) => ({ value: A.key, label: A.label }))]
          }, null, 8, ["modelValue", "options"])
        ]),
        m("label", null, [
          C[12] || (C[12] = qe("정렬", -1)),
          oe(h(Kt), {
            modelValue: p.value,
            "onUpdate:modelValue": C[2] || (C[2] = (A) => p.value = A),
            "aria-label": "알람 정렬",
            options: h(bd).map((A) => ({ value: A.key, label: A.label }))
          }, null, 8, ["modelValue", "options"])
        ]),
        I.value ? (v(), S("label", {
          key: 1,
          ref_key: "searchBox",
          ref: R,
          class: "em-search",
          onKeydown: C[5] || (C[5] = Jr((A) => U(!0), ["esc"])),
          onFocusout: C[6] || (C[6] = (A) => U())
        }, [
          oe(_t, {
            name: "search",
            size: 16
          }),
          oe(h(Mu), {
            modelValue: h(f),
            "onUpdate:modelValue": C[3] || (C[3] = (A) => /* @__PURE__ */ We(f) ? f.value = A : null),
            type: "search",
            name: "q",
            autocomplete: "off",
            spellcheck: "false",
            placeholder: "설비 ID · 설비명 · 태그 검색",
            "aria-label": "알람 검색",
            onInput: C[4] || (C[4] = (A) => f.value = A.target.value)
          }, null, 8, ["modelValue"])
        ], 544)) : (v(), S("button", {
          key: 0,
          type: "button",
          class: "em-search-toggle",
          "aria-label": "알람 검색 열기",
          "aria-expanded": "false",
          onClick: T
        }, [
          oe(_t, {
            name: "search",
            size: 16
          })
        ])),
        P.value ? (v(), S("button", {
          key: 2,
          type: "button",
          class: "alarm-reset",
          onClick: J
        }, "초기화")) : fe("", !0)
      ]),
      Ie.value === "list" ? (v(), S("section", SC, [
        m("div", PC, [
          m("p", xC, [
            qe($(ue.value), 1),
            ke.value ? (v(), S("span", CC, " · 새 알람 " + $(ke.value) + "건", 1)) : fe("", !0)
          ]),
          a.value ? fe("", !0) : (v(), ye(lC, {
            key: 0,
            status: h(r).connection
          }, null, 8, ["status"]))
        ]),
        G.value ? (v(), S("div", kC, [
          m("span", null, "목록을 다시 불러오지 못했습니다. 마지막으로 불러온 목록을 보여 주고 있습니다. (" + $(G.value.title) + ")", 1),
          oe(h(_r), {
            variant: "outline",
            size: "sm",
            type: "button",
            onClick: C[7] || (C[7] = (A) => h(r).refresh())
          }, {
            default: re(() => [...C[13] || (C[13] = [
              qe("다시 조회", -1)
            ])]),
            _: 1
          })
        ])) : fe("", !0),
        m("div", AC, [
          C[15] || (C[15] = m("div", {
            class: "alarm-table__head",
            "aria-hidden": "true"
          }, [
            m("span", null, "우선순위"),
            m("span", null, "설비"),
            m("span", null, "원인"),
            m("span", null, "발생 시각"),
            m("span", null, "처리 상태"),
            m("span", { title: "설비별로 지금 이상으로 잡힌 태그 수. 눌러서 목록을 펼칩니다." }, "이상 태그")
          ], -1)),
          E.value.length ? (v(), S("ul", RC, [
            (v(!0), S(ce, null, De(E.value, (A) => {
              var L;
              return v(), S("li", {
                key: h(bt)(A.alarm)
              }, [
                oe(iC, {
                  alarm: A.alarm,
                  "show-count": "",
                  cleared: A.cleared,
                  "legacy-mark": ae.value,
                  name: (L = h(sa)(A.alarm, h(s).equipment)) == null ? void 0 : L.name,
                  state: Be(A.alarm),
                  fresh: Pe.value.has(h(bt)(A.alarm)),
                  detail: de(A.alarm),
                  expanded: k.value.has(h(bt)(A.alarm)),
                  onToggle: (W) => D(A.alarm),
                  onSelectDetail: (W) => X(A.alarm)
                }, null, 8, ["alarm", "cleared", "legacy-mark", "name", "state", "fresh", "detail", "expanded", "onToggle", "onSelectDetail"]),
                k.value.has(h(bt)(A.alarm)) ? (v(), ye(mC, {
                  key: 0,
                  alarm: A.alarm,
                  detail: de(A.alarm),
                  onSelectTag: (W) => _e(A.alarm, W)
                }, null, 8, ["alarm", "detail", "onSelectTag"])) : fe("", !0)
              ]);
            }), 128))
          ])) : (v(), S("p", TC, [
            m("span", EC, [
              oe(_t, {
                name: "search",
                size: 18
              })
            ]),
            C[14] || (C[14] = qe("조건에 맞는 알람이 없습니다.", -1))
          ]))
        ])
      ])) : Ie.value === "pending" ? (v(), S("p", MC, "선택한 플랜트의 알람 상태를 아직 받지 못했습니다.")) : (v(), ye($x, {
        key: 3,
        state: Ie.value,
        error: h(r).error,
        onRetry: C[8] || (C[8] = (A) => h(r).refresh()),
        onReset: J
      }, null, 8, ["state", "error"]))
    ], 8, _C));
  }
}, DC = /* @__PURE__ */ Ft($C, [["__scopeId", "data-v-c7ed41c9"]]), qC = {
  class: "em-pager",
  "aria-label": "페이지"
}, BC = {
  key: 0,
  class: "em-ell",
  "aria-hidden": "true"
}, NC = {
  __name: "ListPager",
  props: { page: { type: Number, required: !0 }, total: { type: Number, required: !0 }, compact: Boolean },
  emits: ["go"],
  setup(e, { emit: t }) {
    const n = e, r = t, s = x(() => {
      const a = n.total, o = n.page;
      return n.compact ? a <= 5 ? Array.from({ length: a }, (l, u) => u + 1) : o <= 2 ? [1, 2, 3, "…", a] : o >= a - 1 ? [1, "…", a - 2, a - 1, a] : [1, "…", o, "…", a] : a <= 7 ? Array.from({ length: a }, (l, u) => u + 1) : o <= 4 ? [1, 2, 3, 4, 5, "…", a] : o >= a - 3 ? [1, "…", a - 4, a - 3, a - 2, a - 1, a] : [1, "…", o - 1, o, o + 1, "…", a];
    }), i = (a) => {
      a >= 1 && a <= n.total && a !== n.page && r("go", a);
    };
    return (a, o) => (v(), S("nav", qC, [
      Oe(a.$slots, "default"),
      e.total > 1 ? (v(), S(ce, { key: 0 }, [
        oe(h(_r), {
          variant: "ghost",
          size: "sm",
          disabled: e.page === 1,
          "aria-label": "첫 페이지",
          class: "em-nav",
          onClick: o[0] || (o[0] = (l) => i(1))
        }, {
          default: re(() => [...o[4] || (o[4] = [
            m("svg", {
              viewBox: "0 0 24 24",
              width: "16",
              height: "16",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "aria-hidden": "true"
            }, [
              m("path", { d: "m11 17-5-5 5-5" }),
              m("path", { d: "m18 17-5-5 5-5" })
            ], -1)
          ])]),
          _: 1
        }, 8, ["disabled"]),
        oe(h(_r), {
          variant: "ghost",
          size: "sm",
          disabled: e.page === 1,
          "aria-label": "이전 페이지",
          class: "em-nav",
          onClick: o[1] || (o[1] = (l) => i(e.page - 1))
        }, {
          default: re(() => [...o[5] || (o[5] = [
            m("svg", {
              viewBox: "0 0 24 24",
              width: "16",
              height: "16",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "aria-hidden": "true"
            }, [
              m("path", { d: "m15 18-6-6 6-6" })
            ], -1)
          ])]),
          _: 1
        }, 8, ["disabled"]),
        (v(!0), S(ce, null, De(s.value, (l, u) => (v(), S(ce, { key: u }, [
          l === "…" ? (v(), S("span", BC, "⋯")) : (v(), ye(h(_r), {
            key: 1,
            variant: "ghost",
            size: "sm",
            class: Ge({ on: l === e.page }),
            "aria-current": l === e.page ? "page" : void 0,
            "aria-label": `${l}페이지`,
            onClick: (c) => i(l)
          }, {
            default: re(() => [
              qe($(l), 1)
            ]),
            _: 2
          }, 1032, ["class", "aria-current", "aria-label", "onClick"]))
        ], 64))), 128)),
        oe(h(_r), {
          variant: "ghost",
          size: "sm",
          disabled: e.page === e.total,
          "aria-label": "다음 페이지",
          class: "em-nav",
          onClick: o[2] || (o[2] = (l) => i(e.page + 1))
        }, {
          default: re(() => [...o[6] || (o[6] = [
            m("svg", {
              viewBox: "0 0 24 24",
              width: "16",
              height: "16",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "aria-hidden": "true"
            }, [
              m("path", { d: "m9 18 6-6-6-6" })
            ], -1)
          ])]),
          _: 1
        }, 8, ["disabled"]),
        oe(h(_r), {
          variant: "ghost",
          size: "sm",
          disabled: e.page === e.total,
          "aria-label": "마지막 페이지",
          class: "em-nav",
          onClick: o[3] || (o[3] = (l) => i(e.total))
        }, {
          default: re(() => [...o[7] || (o[7] = [
            m("svg", {
              viewBox: "0 0 24 24",
              width: "16",
              height: "16",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "aria-hidden": "true"
            }, [
              m("path", { d: "m6 17 5-5-5-5" }),
              m("path", { d: "m13 17 5-5-5-5" })
            ], -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 64)) : fe("", !0)
    ]));
  }
}, qd = { ACTIVE: 0, CRITICAL: 0, WARNING: 1, INFO: 2, LOADING: 3, UNKNOWN: 3, NONE: 4 }, Bd = (e) => {
  var t;
  return Number(((t = /\d+/.exec((e == null ? void 0 : e.label) ?? "")) == null ? void 0 : t[0]) ?? 0);
}, Nd = (e, t) => String(e ?? "").localeCompare(String(t ?? ""), "ko", { numeric: !0, sensitivity: "base" }), Fd = (e) => e.displayEquipmentId || e.equipmentId, FC = (e) => Math.max(1, Number.parseInt(e, 10) || 1);
function Ea(e) {
  const [t, n] = String(e || "").split(":");
  return t && (n === "asc" || n === "desc") ? { key: t, direction: n } : null;
}
function LC(e, t) {
  const n = Ea(e);
  return (n == null ? void 0 : n.key) !== t ? `${t}:asc` : n.direction === "asc" ? `${t}:desc` : "";
}
function mh(e, t, { value: n, state: r }) {
  const s = Ea(t);
  if (!s) return e;
  const i = s.direction === "asc" ? 1 : -1, a = s.key === "state" ? (o, l) => (qd[r(o).key] ?? 5) - (qd[r(l).key] ?? 5) || Bd(r(l)) - Bd(r(o)) : (o, l) => Nd(n(o, s.key), n(l, s.key));
  return [...e].sort((o, l) => i * a(o, l) || Nd(Fd(o), Fd(l)));
}
const VC = async () => null, Ld = (e) => ({
  ...e,
  userId: `backend-${e.id}`,
  displayName: e.display_name,
  roleLabel: e.role
}), UC = /* @__PURE__ */ ru("auth", {
  state: () => ({ user: null, ready: !1 }),
  actions: {
    async restore() {
      try {
        this.user = Ld(await qn.restore());
      } catch {
        this.user = null;
      }
      this.ready = !0;
    },
    async login(e, t) {
      return this.user = Ld(await qn.login()), this.ready = !0, this.user;
    },
    signup: (e, t, n) => qn.signup(),
    async logout() {
      this.user = null;
      try {
        await qn.logout();
      } finally {
        this.ready = !0;
      }
    }
  }
}), hh = /* @__PURE__ */ ru("histories", () => {
  const e = /* @__PURE__ */ F([]), t = /* @__PURE__ */ F("idle"), n = /* @__PURE__ */ F("");
  let r = 0, s = null;
  function i() {
    var l;
    if (s) return s;
    const o = ++r;
    return t.value !== "ready" && (t.value = "loading"), s = VC({ admin: ((l = UC().user) == null ? void 0 : l.role) === "ADMIN" }).then((u) => {
      o === r && (e.value = u ?? [], n.value = "", t.value = u ? "ready" : "unavailable", console.info("[histories] loaded", { status: t.value, count: e.value.length }));
    }).catch((u) => {
      o === r && (n.value = u.message || "이력을 불러오지 못했습니다.", t.value = "error", console.warn("[histories] load failed", { error_type: u.name, status: u.status }));
    }).finally(() => {
      o === r && (s = null);
    }), s;
  }
  function a() {
    r++, s = null, e.value = [], t.value = "idle", n.value = "";
  }
  return { items: e, status: t, error: n, load: i, reset: a };
}), GC = (e) => e.occurredAt ? `발생 ${e.occurredAt}` : e.createdAt ? `등록 ${e.createdAt.slice(0, 10)}` : "", Vd = (e) => e.displayEquipmentId || e.equipmentId, vh = (e, t) => e.filter((n) => n.equipmentId === t).sort((n, r) => r.sortAt - n.sortAt || n.sourceId.localeCompare(r.sourceId)), HC = { class: "equipment-history" }, jC = {
  key: 0,
  class: "state"
}, zC = {
  key: 1,
  class: "state"
}, KC = {
  key: 2,
  class: "em-err",
  role: "alert"
}, WC = {
  key: 3,
  class: "state"
}, XC = { key: 4 }, YC = { class: "meta" }, ZC = { key: 0 }, JC = {
  __name: "EquipmentHistory",
  props: { equipmentId: { type: String, required: !0 }, mode: { type: String, required: !0 } },
  setup(e) {
    const t = e, n = hh(), r = x(() => vh(n.items, t.equipmentId)), s = x(() => t.mode === "maint" ? [["조치 및 결과", "action"]] : [["이상 현상", "symptom"], ["원인", "cause"]]);
    return It(n.load), Os(n.load), (i, a) => {
      const o = Ja("RouterLink");
      return v(), S("div", HC, [
        h(n).status === "idle" || h(n).status === "loading" ? (v(), S("p", jC, "불러오는 중…")) : h(n).status === "unavailable" ? (v(), S("p", zC, "이력 조회 준비 중입니다.")) : h(n).status === "error" ? (v(), S("div", KC, [
          m("b", null, $(e.mode === "maint" ? "정비 이력을 불러오지 못했습니다." : "고장·오류 이력을 불러오지 못했습니다."), 1),
          m("p", null, $(h(n).error), 1),
          m("button", {
            type: "button",
            onClick: a[0] || (a[0] = (...l) => h(n).load && h(n).load(...l))
          }, "다시 시도")
        ])) : r.value.length ? (v(), S("ul", XC, [
          (v(!0), S(ce, null, De(r.value, (l) => (v(), S("li", {
            key: l.id
          }, [
            oe(o, {
              to: { path: "/knowledge", query: { kind: "histories", id: l.id } }
            }, {
              default: re(() => [
                m("span", YC, [
                  m("b", null, $(l.sourceId || "번호 없음"), 1),
                  m("time", null, $(h(GC)(l)), 1)
                ]),
                m("strong", null, $(l.title), 1),
                l.sections.length ? (v(), S("dl", ZC, [
                  (v(!0), S(ce, null, De(s.value, ([u, c]) => (v(), S("div", { key: c }, [
                    m("dt", null, $(u), 1),
                    m("dd", null, $(l[c] || "내용 없음"), 1)
                  ]))), 128))
                ])) : fe("", !0)
              ]),
              _: 2
            }, 1032, ["to"])
          ]))), 128))
        ])) : (v(), S("p", WC, "기록이 없습니다."))
      ]);
    };
  }
}, QC = /* @__PURE__ */ Ft(JC, [["__scopeId", "data-v-5334299a"]]), ek = { class: "page equip-master" }, tk = { class: "panel em-filters" }, nk = { key: 0 }, rk = { class: "em-body" }, sk = {
  class: "panel em-list",
  "aria-label": "설비 목록"
}, ik = { key: 0 }, ak = { key: 1 }, ok = ["aria-sort"], lk = ["title", "onClick"], uk = ["onClick"], ck = { class: "em-id" }, dk = ["aria-pressed", "onClick"], fk = ["title"], pk = { key: 0 }, mk = { key: 1 }, hk = { key: 0 }, vk = ["colspan"], gk = { class: "em-total" }, yk = {
  class: "panel em-detail",
  "aria-label": "설비 상세"
}, bk = { class: "eq-head" }, _k = { class: "eq-head__top" }, Ik = { class: "eq-id" }, wk = ["title"], Sk = {
  key: 0,
  class: "eq-en"
}, Pk = {
  class: "eq-actions",
  "aria-label": "설비 바로가기"
}, xk = ["aria-labelledby"], Ck = {
  key: 0,
  class: "em-empty"
}, kk = {
  key: 1,
  class: "em-err",
  role: "alert"
}, Ak = {
  key: 2,
  class: "em-tabpanel"
}, Rk = {
  key: 0,
  class: "em-dl"
}, Tk = { class: "eq-path" }, Ek = ["title"], Mk = { key: 0 }, Ok = {
  key: 0,
  class: "em-sub",
  role: "status"
}, $k = { class: "em-mini em-sensor" }, Dk = { key: 0 }, qk = { key: 1 }, Bk = { key: 0 }, Nk = ["title"], Fk = { key: 0 }, Lk = { class: "em-sub" }, Vk = {
  key: 0,
  class: "em-mini"
}, Uk = {
  key: 1,
  class: "em-empty"
}, Gk = {
  class: "empty-orb",
  "aria-hidden": "true"
}, Hk = { class: "em-sub" }, jk = {
  key: 0,
  class: "em-mini"
}, zk = {
  key: 1,
  class: "em-empty"
}, Kk = {
  class: "empty-orb",
  "aria-hidden": "true"
}, Wk = {
  key: 1,
  class: "em-empty"
}, Xk = {
  class: "empty-orb",
  "aria-hidden": "true"
}, Ud = 50, Gd = 44, Yk = {
  __name: "EquipmentMaster",
  setup(e) {
    const t = Ri(), n = xi(), r = Ds(), s = Ti(), i = hh(), a = x(() => t.dataSource === "data-v3"), o = /* @__PURE__ */ F(!1), l = { COMPRESSOR: "압축기", PUMP: "펌프", TURBINE: "터빈", MOTOR: "모터" }, u = (H) => l[H] || String(H ?? "").replace(/^[A-Z]{1,3}\s+(?=[가-힣])/, ""), c = [{ value: "CRITICAL", label: "High" }, { value: "WARNING", label: "Medium" }, { value: "INFO", label: "Low" }, { value: "NONE", label: "알람 미발생" }], d = x(() => a.value ? [
      { value: "ACTIVE", label: "알람 발생" },
      { value: "NONE", label: "알람 미발생" },
      { value: "UNKNOWN", label: "알람 상태 확인 불가" }
    ] : c), f = [
      { key: "info", label: "기본정보", error: "기본정보를 불러오지 못했습니다." },
      { key: "sensor", label: "센서 기준", error: "센서 기준을 불러오지 못했습니다." },
      { key: "failure", label: "고장·오류 이력", error: "고장·오류 이력을 불러오지 못했습니다." },
      { key: "maintenance", label: "정비 이력", error: "정비 이력을 불러오지 못했습니다." }
    ], p = /* @__PURE__ */ F(10), y = /* @__PURE__ */ F(Ud), g = /* @__PURE__ */ F(null), b = /* @__PURE__ */ F(!1);
    let P = null;
    function I() {
      var Z;
      const H = ((Z = g.value) == null ? void 0 : Z.clientHeight) || 0;
      H && (b.value = g.value.clientWidth < 420, p.value = Math.max(4, Math.min(14, Math.floor((H - Gd) / Ud))), y.value = Math.floor((H - Gd) / p.value * 100) / 100);
    }
    It(() => {
      o.value = !0, I(), g.value && (P = new ResizeObserver(I), P.observe(g.value)), Ae(a, (H) => {
        H ? s.start() : s.stop();
      }, { immediate: !0 });
    }), Os(() => {
      o.value = !0, a.value && s.start();
    }), xr(() => {
      o.value = !1, s.stop();
    }), Jt(() => {
      P == null || P.disconnect(), s.stop();
    });
    const R = (H) => a.value ? H : `${String(H).replace("ZONE-", "")}구역`, T = (H) => x({ get: () => String(n.query[H] || ""), set: (Z) => r.replace({ query: { ...n.query, [H]: Z || void 0, page: void 0 } }) }), U = x(() => FC(n.query.page)), J = (H) => {
      H !== U.value && r.replace({ query: { ...n.query, page: String(H) } });
    }, O = x(() => f.some((H) => H.key === n.query.tab) ? String(n.query.tab) : "info"), M = x(() => f.find((H) => H.key === O.value)), z = (H) => r.replace({ query: { ...n.query, tab: H } });
    function q(H) {
      var ve;
      const Z = f.findIndex((Ze) => Ze.key === O.value), Ye = { ArrowRight: Z + 1, ArrowLeft: Z - 1, Home: 0, End: f.length - 1 }[H.key];
      if (Ye === void 0) return;
      H.preventDefault();
      const lt = (Ye + f.length) % f.length;
      z(f[lt].key), (ve = H.currentTarget.querySelectorAll("[role=tab]")[lt]) == null || ve.focus();
    }
    const K = T("zone"), Y = T("state"), ie = T("search"), ae = T("type"), k = T("unit_group"), D = /* @__PURE__ */ F(!!ie.value), E = /* @__PURE__ */ F(null);
    Ae(ie, (H) => {
      H && (D.value = !0);
    });
    async function X() {
      var H, Z;
      D.value = !0, await rt(), (Z = (H = E.value) == null ? void 0 : H.querySelector("input")) == null || Z.focus();
    }
    function _e(H = !1) {
      H && (ie.value = ""), (H || !ie.value) && (D.value = !1);
    }
    const de = x(() => [...new Set(t.equipment.map((H) => H.zoneId))]), Be = (H) => zw(H.plant || H.zoneId, H.displayEquipmentId || H.equipmentId), Ie = x(() => (K.value ? [K.value] : de.value).flatMap((H) => Eu(H).map((Z) => ({ value: Z.id, label: K.value ? Z.name : `${R(H)} · ${Z.name}` })))), Pe = (H) => [...new Set(t.equipment.filter((Z) => {
      var Ye;
      return (!K.value || Z.zoneId === K.value) && (!H || ((Ye = Be(Z)) == null ? void 0 : Ye.unitGroupId) === H);
    }).map((Z) => Z.type))].filter(Boolean).sort(), Ne = x(() => Pe(k.value).map((H) => ({ value: H, label: u(H) })));
    Ae(() => [K.value, k.value, ae.value, t.loaded, t.equipment.length], () => {
      if (n.path !== "/equip" || !t.loaded || !t.equipment.length) return;
      const H = {}, Z = Ie.value.some((Ye) => Ye.value === k.value) ? k.value : "";
      k.value && !Z && (H.unit_group = void 0), ae.value && !Pe(Z).includes(ae.value) && (H.type = void 0), Object.keys(H).length && r.replace({ query: { ...n.query, ...H, page: void 0 } });
    }, { immediate: !0 });
    const Me = x(() => a.value ? t.equipment.map((H) => ({ ...H, alarmState: Ym(H, s) })) : QI(t.equipment, t.monitoringAlarms)), ke = x(() => Me.value.filter((H) => {
      var Z;
      return (!K.value || H.zoneId === K.value) && (!ae.value || H.type === ae.value) && (!k.value || ((Z = Be(H)) == null ? void 0 : Z.unitGroupId) === k.value) && (!Y.value || le(H).key === Y.value) && (!ie.value || `${H.name} ${H.equipmentId} ${H.displayEquipmentId} ${(H.aliases || []).join(" ")}`.toLowerCase().includes(ie.value.toLowerCase()));
    })), G = T("sort"), ue = x(() => [
      { key: "id", label: "설비 ID" },
      { key: "name", label: "설비명" },
      { key: "type", label: "유형" },
      { key: "zone", label: "공장" },
      ...a.value ? [] : [{ key: "model", label: "모델" }, { key: "age", label: "운전연수" }],
      { key: "state", label: "상태" }
    ]), se = (H, Z) => ({
      id: H.displayEquipmentId || H.equipmentId,
      name: H.name,
      type: u(H.type),
      zone: R(H.zoneId),
      model: H.model,
      age: H.age
    })[Z], xe = x(() => mh(ke.value, G.value, { value: se, state: (H) => le(H) })), _ = (H) => {
      var Z;
      return ((Z = Ea(G.value)) == null ? void 0 : Z.key) === H ? Ea(G.value).direction : "";
    }, w = (H) => {
      G.value = LC(G.value, H);
    }, C = x(() => Math.max(1, Math.ceil(ke.value.length / p.value))), A = x(() => xe.value.slice((U.value - 1) * p.value, U.value * p.value)), L = x(() => {
      var H;
      return Qn(String(n.query.equip_id || "")) || ((H = xe.value[0]) == null ? void 0 : H.equipmentId) || "";
    }), W = x(() => Me.value.find((H) => H.equipmentId === L.value) || null), le = (H) => H.alarmState || (H.severity ? { key: H.severity, label: ew[H.severity] } : { key: "NONE", label: "알람 미발생" });
    function pe(H) {
      var Ye, lt;
      if (r.replace({ query: { ...n.query, equip_id: a.value ? H.equipmentId : H.displayEquipmentId } }), ((Ye = t.session) == null ? void 0 : Ye.context.equipmentId) === H.equipmentId || (lt = t.session) != null && lt.issueAlarmId) return;
      const Z = t.panelOpen;
      t.selectContext(H.equipmentId, null, {}), t.panelOpen = Z;
    }
    function me(H) {
      H !== "…" && H >= 1 && H <= C.value && J(H);
    }
    Ae(() => [n.query.equip_id, t.loaded, t.dataSource, p.value], () => {
      const H = xe.value.findIndex((Z) => Z.equipmentId === L.value);
      H >= 0 && n.query.equip_id && !n.query.page && J(Math.floor(H / p.value) + 1);
    }, { immediate: !0 }), Ae(C, (H) => {
      t.loaded && U.value > H && J(H);
    });
    const ne = /* @__PURE__ */ F(null), Ce = /* @__PURE__ */ F([]), be = /* @__PURE__ */ F(!1), Re = /* @__PURE__ */ F("");
    let Se = 0;
    async function Le() {
      const H = ++Se;
      if (ne.value = null, Ce.value = [], Re.value = "", !(!L.value || !t.loaded)) {
        be.value = !0;
        try {
          const Z = await Ca.master(L.value), Ye = a.value ? W.value.sensors.map((lt) => ({ ...lt, threshold: null, limits: lt.metadata })) : await Promise.all(Object.entries(ui).map(async ([lt, ve]) => {
            const Ze = await Ca.series(L.value, lt, Ir(1));
            return { sensorId: lt, label: ve, tagId: Ze.tagId, unit: Ze.unit, threshold: Ze.threshold, ...Z.stats[lt] || {} };
          }));
          H === Se && (ne.value = Z, Ce.value = Ye);
        } catch (Z) {
          H === Se && (Re.value = Z.message);
        } finally {
          H === Se && (be.value = !1);
        }
      }
    }
    Ae(() => [L.value, t.loaded, t.dataSource], Le, { immediate: !0 });
    const je = /* @__PURE__ */ F(/* @__PURE__ */ new Map()), ze = /* @__PURE__ */ F(!1);
    Ae(() => {
      var H;
      return o.value && a.value && O.value === "sensor" ? (H = W.value) == null ? void 0 : H.equipmentId : null;
    }, (H, Z, Ye) => {
      if (je.value = /* @__PURE__ */ new Map(), ze.value = !1, !H) return;
      const { zoneId: lt, displayEquipmentId: ve } = W.value, Ze = new AbortController();
      let wt = !1;
      async function Qt() {
        if (!(wt || document.hidden)) {
          wt = !0;
          try {
            const un = await qn.get(`/plants/${lt.toLowerCase()}/current-values`, { signal: Ze.signal });
            if (Ze.signal.aborted) return;
            je.value = new Map(un.values.filter((Lt) => Lt.equip_id === ve || Lt.equip_id === H).map((Lt) => [Lt.tag_id, Lt])), ze.value = !1;
          } catch {
            Ze.signal.aborted || (ze.value = !0);
          } finally {
            wt = !1;
          }
        }
      }
      const ln = setInterval(Qt, 5e3);
      document.addEventListener("visibilitychange", Qt), Ye(() => {
        Ze.abort(), clearInterval(ln), document.removeEventListener("visibilitychange", Qt);
      }), Qt();
    });
    const Je = (H) => String(H || "").slice(0, 10).replaceAll("-", "."), ot = x(() => ne.value ? [...ne.value.failures.map((H) => ({ ...H, kind: "고장" })), ...ne.value.errors.map((H) => ({ ...H, kind: "오류" }))].sort((H, Z) => Z.at.localeCompare(H.at)) : []), yt = x(() => a.value && W.value ? vh(i.items, Vd(W.value))[0] : null), pt = x(() => {
      var H, Z;
      return ((H = yt.value) == null ? void 0 : H.occurredAt) || ((Z = yt.value) == null ? void 0 : Z.createdAt);
    }), mt = x(() => {
      var Z, Ye;
      const H = ((Z = W.value) == null ? void 0 : Z.name) ?? "";
      return ra(H) === H ? "" : ((Ye = /\(([^()]*[A-Za-z][^()]*)\)\s*$/.exec(H)) == null ? void 0 : Ye[1]) ?? "";
    }), on = x(() => {
      const H = W.value;
      if (!H) return [];
      const Z = a.value ? Be(H) : null;
      return [
        { label: "단지", value: "울산 CLX" },
        { label: "공장", value: R(H.zoneId) },
        ...a.value ? [{ label: "공정 그룹", value: (Z == null ? void 0 : Z.unitGroup) || "—" }, { label: "세부 공정", value: (Z == null ? void 0 : Z.unit) || "—" }] : []
      ];
    }), it = x(() => {
      var H, Z;
      return a.value ? pt.value : (Z = (H = ne.value) == null ? void 0 : H.maint[0]) == null ? void 0 : Z.at;
    }), at = x(() => {
      var H, Z;
      return a.value ? pt.value : (Z = (H = ne.value) == null ? void 0 : H.failures[0]) == null ? void 0 : Z.at;
    });
    Ae(a, (H) => {
      H && i.load();
    }, { immediate: !0 });
    const Rt = (H, Z = 1) => Number.isFinite(H) ? H.toFixed(Z) : "—";
    return (H, Z) => {
      var lt;
      const Ye = Ja("RouterLink");
      return v(), S("div", ek, [
        Z[35] || (Z[35] = m("h1", { class: "sr-title" }, "설비 현황", -1)),
        m("div", tk, [
          m("label", null, [
            Z[8] || (Z[8] = qe("공장", -1)),
            oe(h(Kt), {
              modelValue: h(K),
              "onUpdate:modelValue": Z[0] || (Z[0] = (ve) => /* @__PURE__ */ We(K) ? K.value = ve : null),
              "aria-label": "공장",
              options: [{ value: "", label: "전체" }, ...de.value.map((ve) => ({ value: ve, label: R(ve) }))]
            }, null, 8, ["modelValue", "options"])
          ]),
          a.value ? (v(), S("label", nk, [
            Z[9] || (Z[9] = qe("공정 그룹", -1)),
            oe(h(Kt), {
              modelValue: h(k),
              "onUpdate:modelValue": Z[1] || (Z[1] = (ve) => /* @__PURE__ */ We(k) ? k.value = ve : null),
              "aria-label": "공정 그룹",
              options: [{ value: "", label: "전체" }, ...Ie.value]
            }, null, 8, ["modelValue", "options"])
          ])) : fe("", !0),
          m("label", null, [
            Z[10] || (Z[10] = qe("설비 유형", -1)),
            oe(h(Kt), {
              modelValue: h(ae),
              "onUpdate:modelValue": Z[2] || (Z[2] = (ve) => /* @__PURE__ */ We(ae) ? ae.value = ve : null),
              "aria-label": "설비 유형",
              options: [{ value: "", label: "전체" }, ...Ne.value]
            }, null, 8, ["modelValue", "options"])
          ]),
          m("label", null, [
            Z[11] || (Z[11] = qe("알람 상태", -1)),
            oe(h(Kt), {
              modelValue: h(Y),
              "onUpdate:modelValue": Z[3] || (Z[3] = (ve) => /* @__PURE__ */ We(Y) ? Y.value = ve : null),
              "aria-label": "알람 상태",
              options: [{ value: "", label: "전체" }, ...d.value]
            }, null, 8, ["modelValue", "options"])
          ]),
          D.value ? (v(), S("label", {
            key: 2,
            ref_key: "searchBox",
            ref: E,
            class: "em-search",
            onKeydown: Z[6] || (Z[6] = Jr((ve) => _e(!0), ["esc"])),
            onFocusout: Z[7] || (Z[7] = (ve) => _e())
          }, [
            oe(_t, {
              name: "search",
              size: 16
            }),
            oe(h(Mu), {
              modelValue: h(ie),
              "onUpdate:modelValue": Z[4] || (Z[4] = (ve) => /* @__PURE__ */ We(ie) ? ie.value = ve : null),
              type: "search",
              "aria-label": "설비 검색",
              name: "q",
              autocomplete: "off",
              spellcheck: "false",
              placeholder: "설비 ID / 설비명 검색",
              onInput: Z[5] || (Z[5] = (ve) => ie.value = ve.target.value)
            }, null, 8, ["modelValue"])
          ], 544)) : (v(), S("button", {
            key: 1,
            type: "button",
            class: "em-search-toggle",
            "aria-label": "설비 검색 열기",
            "aria-expanded": "false",
            onClick: X
          }, [
            oe(_t, {
              name: "search",
              size: 16
            })
          ]))
        ]),
        m("div", rk, [
          m("section", sk, [
            m("div", {
              ref_key: "listWrap",
              ref: g,
              class: "em-table-wrap",
              style: Ct({ "--em-row": y.value + "px" })
            }, [
              m("table", {
                class: Ge(["em-table", { full: A.value.length === p.value }])
              }, [
                a.value ? (v(), S("colgroup", ik, [...Z[12] || (Z[12] = [
                  m("col", { style: { width: "92px" } }, null, -1),
                  m("col", { style: { width: "28%" } }, null, -1),
                  m("col", null, null, -1),
                  m("col", { style: { width: "64px" } }, null, -1),
                  m("col", { style: { width: "128px" } }, null, -1)
                ])])) : (v(), S("colgroup", ak, [...Z[13] || (Z[13] = [
                  m("col", { style: { width: "11%" } }, null, -1),
                  m("col", { style: { width: "24%" } }, null, -1),
                  m("col", { style: { width: "12%" } }, null, -1),
                  m("col", { style: { width: "10%" } }, null, -1),
                  m("col", { style: { width: "12%" } }, null, -1),
                  m("col", { style: { width: "10%" } }, null, -1),
                  m("col", { style: { width: "21%" } }, null, -1)
                ])])),
                m("thead", null, [
                  m("tr", null, [
                    (v(!0), S(ce, null, De(ue.value, (ve) => (v(), S("th", {
                      key: ve.key,
                      "aria-sort": _(ve.key) === "asc" ? "ascending" : _(ve.key) === "desc" ? "descending" : "none"
                    }, [
                      m("button", {
                        type: "button",
                        class: Ge(["em-sort", _(ve.key)]),
                        title: `${ve.label} 정렬`,
                        onClick: (Ze) => w(ve.key)
                      }, [
                        qe($(ve.label), 1),
                        Z[14] || (Z[14] = m("i", { "aria-hidden": "true" }, null, -1))
                      ], 10, lk)
                    ], 8, ok))), 128))
                  ])
                ]),
                m("tbody", null, [
                  (v(!0), S(ce, null, De(A.value, (ve) => (v(), S("tr", {
                    key: ve.equipmentId,
                    class: Ge({ selected: ve.equipmentId === L.value }),
                    onClick: (Ze) => pe(ve)
                  }, [
                    m("td", ck, [
                      m("button", {
                        type: "button",
                        class: "em-idbtn",
                        "aria-pressed": ve.equipmentId === L.value,
                        onClick: dn((Ze) => pe(ve), ["stop"])
                      }, $(ve.displayEquipmentId), 9, dk)
                    ]),
                    m("td", {
                      class: "em-name",
                      title: ve.name
                    }, [
                      m("span", null, $(h(ra)(ve.name)), 1)
                    ], 8, fk),
                    m("td", null, $(u(ve.type)), 1),
                    m("td", null, $(R(ve.zoneId)), 1),
                    a.value ? fe("", !0) : (v(), S("td", pk, $(ve.model), 1)),
                    a.value ? fe("", !0) : (v(), S("td", mk, $(ve.age == null ? "—" : ve.age + "년"), 1)),
                    m("td", null, [
                      oe(h(Ll), {
                        variant: "outline",
                        class: Ge(["em-badge", le(ve).key])
                      }, {
                        default: re(() => [
                          Z[15] || (Z[15] = m("i", null, null, -1)),
                          qe($(le(ve).label), 1)
                        ]),
                        _: 2
                      }, 1032, ["class"])
                    ])
                  ], 10, uk))), 128)),
                  A.value.length ? fe("", !0) : (v(), S("tr", hk, [
                    m("td", {
                      colspan: ue.value.length,
                      class: "em-empty"
                    }, "조건에 맞는 설비가 없습니다.", 8, vk)
                  ]))
                ])
              ], 2)
            ], 4),
            oe(NC, {
              compact: b.value,
              page: U.value,
              total: C.value,
              onGo: me
            }, {
              default: re(() => [
                m("span", gk, "총 " + $(ke.value.length) + "대", 1)
              ]),
              _: 1
            }, 8, ["compact", "page", "total"])
          ]),
          m("aside", yk, [
            W.value ? (v(), S(ce, { key: 0 }, [
              m("header", bk, [
                m("div", _k, [
                  m("b", Ik, $(W.value.displayEquipmentId), 1),
                  oe(h(Ll), {
                    variant: "outline",
                    class: Ge(["em-badge", le(W.value).key])
                  }, {
                    default: re(() => [
                      Z[16] || (Z[16] = m("i", null, null, -1)),
                      qe($(le(W.value).label), 1)
                    ]),
                    _: 1
                  }, 8, ["class"])
                ]),
                m("h2", {
                  class: "eq-name",
                  title: W.value.name
                }, $(h(ra)(W.value.name)), 9, wk),
                mt.value ? (v(), S("p", Sk, $(mt.value), 1)) : fe("", !0),
                m("nav", Pk, [
                  oe(Ye, {
                    class: "detail-shortcut",
                    to: h(xa)(W.value.equipmentId, a.value ? (lt = W.value.sensors[0]) == null ? void 0 : lt.sensorId : "vibration", h(ta)() || h(Ir)())
                  }, {
                    default: re(() => [
                      oe(_t, {
                        name: "trend",
                        size: 16
                      }),
                      Z[17] || (Z[17] = qe("트렌드", -1)),
                      Z[18] || (Z[18] = m("span", { "aria-hidden": "true" }, "↗", -1))
                    ]),
                    _: 1
                  }, 8, ["to"]),
                  oe(Ye, {
                    class: Ge(["detail-shortcut", { hot: le(W.value).key === "ACTIVE" }]),
                    to: { path: "/alarms/live", query: a.value ? { plant: W.value.plant || W.value.zoneId, equip_id: W.value.displayEquipmentId || W.value.equipmentId } : { search: W.value.equipmentId } }
                  }, {
                    default: re(() => [
                      oe(_t, {
                        name: "alert",
                        size: 16
                      }),
                      Z[19] || (Z[19] = qe("실시간 알람", -1)),
                      Z[20] || (Z[20] = m("span", { "aria-hidden": "true" }, "↗", -1))
                    ]),
                    _: 1
                  }, 8, ["class", "to"])
                ])
              ]),
              m("div", {
                class: "em-tabs",
                role: "tablist",
                "aria-label": "설비 상세 항목",
                onKeydown: q
              }, [
                (v(), S(ce, null, De(f, (ve) => oe(h(_r), {
                  variant: "ghost",
                  size: "sm",
                  key: ve.key,
                  id: `em-tab-${ve.key}`,
                  role: "tab",
                  "aria-selected": O.value === ve.key,
                  "aria-controls": O.value === ve.key ? "em-tabpanel" : void 0,
                  tabindex: O.value === ve.key ? 0 : -1,
                  class: Ge({ on: O.value === ve.key }),
                  onClick: (Ze) => z(ve.key)
                }, {
                  default: re(() => [
                    qe($(ve.label), 1)
                  ]),
                  _: 2
                }, 1032, ["id", "aria-selected", "aria-controls", "tabindex", "class", "onClick"])), 64))
              ], 32),
              m("div", {
                id: "em-tabpanel",
                role: "tabpanel",
                "aria-labelledby": `em-tab-${O.value}`
              }, [
                be.value ? (v(), S("div", Ck, "불러오는 중…")) : Re.value ? (v(), S("div", kk, [
                  m("b", null, $(M.value.error), 1),
                  m("p", null, $(Re.value), 1),
                  m("button", {
                    type: "button",
                    onClick: Le
                  }, "다시 시도")
                ])) : ne.value ? (v(), S("div", Ak, [
                  O.value === "info" ? (v(), S("dl", Rk, [
                    m("div", null, [
                      Z[21] || (Z[21] = m("dt", null, "설비 유형", -1)),
                      m("dd", null, $(u(W.value.type)), 1)
                    ]),
                    m("div", null, [
                      Z[22] || (Z[22] = m("dt", null, "소속", -1)),
                      m("dd", null, [
                        m("ol", Tk, [
                          (v(!0), S(ce, null, De(on.value, (ve) => (v(), S("li", {
                            key: ve.label,
                            title: ve.label
                          }, $(ve.value), 9, Ek))), 128))
                        ])
                      ])
                    ]),
                    m("div", null, [
                      Z[23] || (Z[23] = m("dt", null, "센서 태그", -1)),
                      m("dd", null, $(Ce.value.length) + "개", 1)
                    ]),
                    m("div", null, [
                      Z[24] || (Z[24] = m("dt", null, "최근 정비일", -1)),
                      m("dd", null, $(it.value ? Je(it.value) : "기록 없음"), 1)
                    ]),
                    m("div", null, [
                      Z[25] || (Z[25] = m("dt", null, "최근 고장일", -1)),
                      m("dd", null, $(at.value ? Je(at.value) : "기록 없음"), 1)
                    ]),
                    a.value ? (v(!0), S(ce, { key: 0 }, De(ne.value.metadata, (ve, Ze) => (v(), S(ce, { key: Ze }, [
                      Ze !== "설비 유형" ? (v(), S("div", Mk, [
                        m("dt", null, $(Ze), 1),
                        m("dd", null, $(ve ?? "자료 없음"), 1)
                      ])) : fe("", !0)
                    ], 64))), 128)) : fe("", !0)
                  ])) : O.value === "sensor" ? (v(), S(ce, { key: 1 }, [
                    a.value && ze.value ? (v(), S("p", Ok, $(je.value.size ? "최신값 갱신 실패 · 마지막 수신값 표시" : "최신값을 불러오지 못했습니다."), 1)) : fe("", !0),
                    m("table", $k, [
                      a.value ? (v(), S("colgroup", Dk, [...Z[26] || (Z[26] = [
                        m("col", { style: { width: "30%" } }, null, -1),
                        m("col", { style: { width: "40%" } }, null, -1),
                        m("col", { style: { width: "30%" } }, null, -1)
                      ])])) : (v(), S("colgroup", qk, [...Z[27] || (Z[27] = [
                        m("col", { style: { width: "24%" } }, null, -1),
                        m("col", { style: { width: "32%" } }, null, -1),
                        m("col", { style: { width: "24%" } }, null, -1),
                        m("col", { style: { width: "20%" } }, null, -1)
                      ])])),
                      m("thead", null, [
                        m("tr", null, [
                          Z[28] || (Z[28] = m("th", null, "태그", -1)),
                          Z[29] || (Z[29] = m("th", null, "신호", -1)),
                          m("th", null, $(a.value ? "마지막 측정값" : "평균 ± σ"), 1),
                          a.value ? fe("", !0) : (v(), S("th", Bk, "상한 기준"))
                        ])
                      ]),
                      m("tbody", null, [
                        (v(!0), S(ce, null, De(Ce.value, (ve) => {
                          var Ze, wt, Qt;
                          return v(), S("tr", {
                            key: ve.sensorId
                          }, [
                            m("td", null, $(ve.tagId), 1),
                            m("td", null, $(ve.label), 1),
                            m("td", null, [
                              a.value ? (v(), S(ce, { key: 0 }, [
                                m("span", {
                                  title: h(xs)((Ze = je.value.get(ve.tagId)) == null ? void 0 : Ze.measured_at)
                                }, $(Rt((wt = je.value.get(ve.tagId)) == null ? void 0 : wt.value)), 9, Nk),
                                Number.isFinite((Qt = je.value.get(ve.tagId)) == null ? void 0 : Qt.value) ? (v(), S(ce, { key: 0 }, [
                                  qe($(h(fn)(ve.unit)), 1)
                                ], 64)) : fe("", !0)
                              ], 64)) : (v(), S(ce, { key: 1 }, [
                                qe($(Rt(ve.mean)) + " ± " + $(Rt(ve.sd)) + " " + $(h(fn)(ve.unit)), 1)
                              ], 64))
                            ]),
                            a.value ? fe("", !0) : (v(), S("td", Fk, $(Rt(ve.threshold)) + " " + $(h(fn)(ve.unit)), 1))
                          ]);
                        }), 128))
                      ])
                    ])
                  ], 64)) : a.value ? (v(), ye(QC, {
                    key: `${W.value.equipmentId}-${O.value}`,
                    "equipment-id": h(Vd)(W.value),
                    mode: O.value === "maintenance" ? "maint" : "failure"
                  }, null, 8, ["equipment-id", "mode"])) : O.value === "failure" ? (v(), S(ce, { key: 3 }, [
                    m("p", Lk, "고장 " + $(ne.value.failures.length) + "건 · 오류 " + $(ne.value.errors.length) + "건 (최근 8건)", 1),
                    ot.value.length ? (v(), S("table", Vk, [
                      Z[30] || (Z[30] = m("thead", null, [
                        m("tr", null, [
                          m("th", null, "일자"),
                          m("th", null, "구분"),
                          m("th", null, "코드")
                        ])
                      ], -1)),
                      m("tbody", null, [
                        (v(!0), S(ce, null, De(ot.value.slice(0, 8), (ve, Ze) => (v(), S("tr", { key: Ze }, [
                          m("td", null, $(Je(ve.at)), 1),
                          m("td", null, [
                            m("span", {
                              class: Ge(["em-kind", { fail: ve.kind === "고장" }])
                            }, $(ve.kind), 3)
                          ]),
                          m("td", null, $(ve.code), 1)
                        ]))), 128))
                      ])
                    ])) : (v(), S("div", Uk, [
                      m("span", Gk, [
                        oe(_t, {
                          name: "clock",
                          size: 18
                        })
                      ]),
                      Z[31] || (Z[31] = qe("기록이 없습니다.", -1))
                    ]))
                  ], 64)) : (v(), S(ce, { key: 4 }, [
                    m("p", Hk, "부품 교체 " + $(ne.value.maint.length) + "건 (최근 8건)", 1),
                    ne.value.maint.length ? (v(), S("table", jk, [
                      Z[32] || (Z[32] = m("thead", null, [
                        m("tr", null, [
                          m("th", null, "정비일"),
                          m("th", null, "정비 내용")
                        ])
                      ], -1)),
                      m("tbody", null, [
                        (v(!0), S(ce, null, De(ne.value.maint.slice(0, 8), (ve, Ze) => (v(), S("tr", { key: Ze }, [
                          m("td", null, $(Je(ve.at)), 1),
                          m("td", null, $(ve.code) + " 교체", 1)
                        ]))), 128))
                      ])
                    ])) : (v(), S("div", zk, [
                      m("span", Kk, [
                        oe(_t, {
                          name: "clock",
                          size: 18
                        })
                      ]),
                      Z[33] || (Z[33] = qe("기록이 없습니다.", -1))
                    ]))
                  ], 64))
                ])) : fe("", !0)
              ], 8, xk)
            ], 64)) : (v(), S("div", Wk, [
              m("span", Xk, [
                oe(_t, {
                  name: "equipment",
                  size: 18
                })
              ]),
              Z[34] || (Z[34] = qe("목록에서 설비를 선택하세요.", -1))
            ]))
          ])
        ])
      ]);
    };
  }
}, gh = 6e4, Ou = (e, t, n) => {
  const r = Math.min(Math.max(e, n.start), n.end - t);
  return { start: r, end: r + t };
};
function yh(e, t, n, r) {
  const s = e ?? t, i = t.end - t.start, a = s.end - s.start, o = Math.max(Math.min(gh, i), a * r);
  return o >= i ? null : Ou(n - (n - s.start) * (o / a), o, t);
}
function Vl(e, t, n) {
  return e ? Ou(e.start + n, e.end - e.start, t) : null;
}
function Hd(e, t, n) {
  const r = t.end - t.start, s = Math.max(Math.min(gh, r), n);
  return s < r ? Ou((e ?? t).end - s, s, t) : null;
}
const jd = [0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5, 10, 20, 25, 50, 100];
function Zk(e) {
  const t = e.filter(Number.isFinite);
  if (!t.length) return { min: 0, max: 100, step: 20 };
  const n = Math.min(...t), r = Math.max(...t), s = Math.max(r - n, 0.5), i = jd.find((a) => s / a <= 6) ?? jd.at(-1);
  return { min: Math.floor((n - s * 0.08) / i) * i, max: Math.ceil((r + s * 0.08) / i) * i, step: i };
}
const $n = 6e4, Gr = 60 * $n, Ws = 24 * Gr, zd = [
  1e4,
  15e3,
  3e4,
  $n,
  2 * $n,
  5 * $n,
  10 * $n,
  15 * $n,
  30 * $n,
  Gr,
  2 * Gr,
  3 * Gr,
  4 * Gr,
  6 * Gr,
  12 * Gr,
  Ws,
  2 * Ws,
  5 * Ws,
  7 * Ws,
  14 * Ws
];
function Jk(e, t, n = 8) {
  const r = t - e;
  if (!(r > 0)) return Number.isFinite(e) ? { step: $n, ticks: [e] } : { step: $n, ticks: [] };
  const s = zd.find((o) => r / o <= n - 1) ?? zd.at(-1), i = new Date(e).getTimezoneOffset() * $n, a = [];
  for (let o = Math.ceil((e - i) / s) * s + i; o <= t; o += s) a.push(o);
  return { step: s, ticks: a };
}
function Qk(e, t, n) {
  const r = e ?? t, s = r.end - r.start;
  return n === "in" || n === "out" ? yh(e, t, r.start + s / 2, n === "in" ? 0.5 : 2) : n === "left" || n === "right" ? Vl(e, t, (n === "left" ? -0.2 : 0.2) * s) : null;
}
const Zi = (e) => String(e).padStart(2, "0"), Hr = (e) => {
  const t = new Date(e);
  return `${Zi(t.getMonth() + 1)}-${Zi(t.getDate())} ${Zi(t.getHours())}:${Zi(t.getMinutes())}`;
}, Kd = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 1 });
function eA(e) {
  return e.map(({ sensorId: t, data: n }) => {
    var l;
    const r = n.unit ? ` ${fn(n.unit)}` : "";
    let s = 1 / 0, i = -1 / 0, a = null;
    for (const u of n.points) {
      const c = u.min ?? u.value, d = u.max ?? u.value;
      Number.isFinite(c) && c < s && (s = c), Number.isFinite(d) && d > i && (i = d, a = u.t);
    }
    const o = a !== null;
    return { sensorId: t, min: o ? Kd.format(s) + r : "—", max: o ? Kd.format(i) + r : "—", maxAt: o ? Hr(a) : "—", zones: ((l = n.anomalyZones) == null ? void 0 : l.length) || 0 };
  });
}
function tA(e, t, n, r) {
  const s = e.map((a, o) => o).sort((a, o) => e[a] - e[o]), i = [...e];
  s.forEach((a, o) => {
    i[a] = Math.max(e[a], n, o ? i[s[o - 1]] + t : -1 / 0);
  });
  for (let a = s.length - 1; a >= 0; a--) {
    const o = a === s.length - 1 ? r : i[s[a + 1]] - t;
    i[s[a]] = Math.max(n + a * t, Math.min(i[s[a]], o));
  }
  return i;
}
const nA = (e) => {
  let t = 1 / 0;
  for (let n = 2; n < e.length; n++) {
    const r = e[n].t - e[n - 1].t;
    r > 0 && r < t && (t = r);
  }
  return Number.isFinite(t) ? t : 0;
}, rA = { class: "chart-toolbar" }, sA = {
  key: 0,
  class: "trend-tags-alarm"
}, iA = ["aria-pressed"], aA = {
  key: 1,
  class: "threshold-key"
}, oA = {
  key: 2,
  class: "chart-zoom",
  role: "group",
  "aria-label": "차트 확대"
}, lA = {
  key: 0,
  class: "chart-info"
}, uA = { class: "axis-title" }, cA = ["viewBox", "aria-label", "aria-describedby"], dA = ["x", "y", "width", "height"], fA = ["x1", "x2", "y1", "y2"], pA = ["x1", "x2", "y1", "y2"], mA = ["x", "y"], hA = ["clip-path"], vA = ["x1", "x2", "y1", "y2"], gA = ["x", "y", "width", "height", "fill"], yA = ["x", "y", "width", "height", "fill"], bA = ["d", "stroke", "opacity"], _A = ["x1", "x2", "y1", "y2"], IA = ["points"], wA = ["x", "y"], SA = ["x1", "x2", "y1", "y2", "stroke"], PA = ["points", "stroke"], xA = ["x", "y", "width", "height", "rx"], CA = ["cx", "cy", "r", "fill"], kA = ["y"], AA = ["x", "dy"], RA = {
  key: 0,
  class: "alarm-lanes"
}, TA = ["x", "y"], EA = ["onPointerenter"], MA = ["x", "y", "width"], OA = ["x", "y", "width", "height"], $A = ["x", "y", "width", "height", "fill"], DA = ["x", "y"], qA = { key: 1 }, BA = ["x1", "x2", "y1", "y2"], NA = ["x1", "x2", "y1", "y2"], FA = ["cx", "cy", "stroke"], LA = { key: 1 }, VA = ["x", "y", "width"], UA = ["x", "y"], GA = { key: 2 }, HA = ["x", "y", "width"], jA = ["x", "y"], zA = {
  key: 2,
  class: "no-series empty-plot"
}, KA = {
  key: 3,
  class: "no-series"
}, WA = { key: 0 }, Wd = 1200, XA = 360, YA = "#d9584f", ZA = "light-dark(rgba(0,0,0,.25), rgba(255,255,255,.28))", Xs = 20, Xd = 26, ms = 10, Yd = 200, el = 16, JA = {
  __name: "MultiTrendChart",
  props: { rows: { type: Array, required: !0 }, options: { type: Array, default: () => [] }, selected: { type: Array, default: () => [] }, summaryId: { type: String, default: "" }, toolbarTarget: { default: null }, alarmBands: { type: Array, default: () => [] }, windowSpan: { type: Number, default: null } },
  emits: ["toggle"],
  setup(e, { emit: t }) {
    var kn, dr;
    const n = e, r = t, s = /* @__PURE__ */ Yt({ left: 4, right: 120, top: 24, bottom: 34 }), i = /* @__PURE__ */ F(Wd), a = x(() => i.value - s.left - s.right), o = /* @__PURE__ */ F(XA), l = /* @__PURE__ */ F(null), u = /* @__PURE__ */ F(1.45);
    let c = null;
    Ae(l, (N) => {
      c == null || c.disconnect(), !(!N || typeof ResizeObserver > "u") && (c = new ResizeObserver(([Q]) => {
        const { width: j, height: ge } = Q.contentRect;
        !j || !ge || (i.value = Math.min(Wd, Math.max(560, Math.round(j * 1.45))), u.value = i.value / j, o.value = Math.min(900, Math.max(240, Math.round(i.value * ge / j))));
      }), c.observe(N));
    }, { flush: "post" }), Jt(() => c == null ? void 0 : c.disconnect());
    const d = /* @__PURE__ */ F(null), f = /* @__PURE__ */ F(null), p = x(() => n.rows.some((N) => N.data.dataSource === "data-v3")), y = x(() => new Set(n.alarmBands.map((N) => N.sensorId))), g = x(() => new Set(n.alarmBands.filter((N) => !Number.isFinite(N.end)).map((N) => N.sensorId))), b = ["light-dark(rgba(0,0,0,.85), rgba(255,255,255,.9))", "light-dark(rgba(0,0,0,.55), rgba(255,255,255,.6))", "light-dark(rgba(0,0,0,.38), rgba(255,255,255,.4))", "#8fb0f5", "#5bc0be", "#c9a227", "#d58a6a", "#9bbf7a", "light-dark(rgba(0,0,0,.25), rgba(255,255,255,.28))"], P = (N, Q) => g.value.has(N) ? YA : Q ? b[(Q - 1) % b.length] : "#2f6fed";
    function I(N) {
      const Q = N.map((ge) => ge.ma ?? ge.value).filter(Number.isFinite), j = Math.abs(Q.reduce((ge, Ve) => ge + Ve, 0) / (Q.length || 1));
      return j > 0 ? j : Math.max(1e-12, ...N.flatMap((ge) => [ge.min, ge.max]).filter(Number.isFinite).map(Math.abs));
    }
    const R = x(() => n.rows.map((N, Q) => ({ ...N, color: P(N.sensorId, Q), basis: N.data.dataSource === "data-v3" ? I(N.data.points) : Number(N.data.threshold) })).filter((N) => Number.isFinite(N.basis) && N.basis > 0 && N.data.points.length)), T = x(() => R.value.length === 1), U = (N) => {
      var Q;
      return N.data.label || ((Q = n.options.find((j) => j.id === N.sensorId)) == null ? void 0 : Q.label) || N.sensorId;
    }, J = typeof document > "u" ? null : (dr = (kn = document.createElement("canvas")).getContext) == null ? void 0 : dr.call(kn, "2d");
    function O(N, Q) {
      return J ? (J.font = `${Q} ${l.value ? getComputedStyle(l.value).fontFamily : "sans-serif"}`, J.measureText(N).width) : [...N].reduce((j, ge) => j + (ge.charCodeAt(0) > 11904 ? 16 : 10), 0);
    }
    const M = (N, Q) => Q(...R.value.flatMap((j) => Number.isFinite(j.data[N]) ? [j.data[N]] : j.data.points.map((ge) => ge.t))), z = x(() => Math.min(
      M("startMs", Math.min),
      ...R.value.filter((N) => N.data.bucketSeconds != null).map((N) => N.data.points[0].t)
    )), q = x(() => {
      const N = M("endMs", Math.max);
      let Q = -1 / 0, j = 0;
      for (const ge of R.value) {
        const Ve = ge.data.points.findLast((Ue) => Number.isFinite(Ue.ma ?? Ue.value));
        Ve && Ve.t > Q && (Q = Ve.t, j = 6e4 + (ge.data.bucketSeconds ?? 0) * 1e3);
      }
      return Q > z.value && N > Q && N - Q <= j ? Q : N;
    }), K = () => ({ start: z.value, end: q.value }), Y = /* @__PURE__ */ F(null);
    Ae([z, q], () => {
      Y.value = n.windowSpan ? Hd(null, K(), n.windowSpan) : null;
    }), Ae(() => n.windowSpan, (N) => {
      Y.value = N ? Hd(Y.value, K(), N) : null, d.value = null;
    }, { immediate: !0 });
    const ie = x(() => {
      var N;
      return ((N = Y.value) == null ? void 0 : N.start) ?? z.value;
    }), ae = x(() => {
      var N;
      return ((N = Y.value) == null ? void 0 : N.end) ?? q.value;
    }), k = `trend-clip-${Sr()}`, D = `trend-hatch-${Sr()}`, E = (N, Q) => Number.isFinite(Q.ma ?? Q.value) ? (Q.ma ?? Q.value) / N.basis * 100 : NaN, X = (N, Q) => T.value ? Number.isFinite(Q.ma ?? Q.value) ? Q.ma ?? Q.value : NaN : E(N, Q), _e = x(() => p.value || !R.value.length ? null : T.value ? Number(R.value[0].data.threshold) : 100), de = x(() => T.value ? fn(R.value[0].data.unit) || "" : "%"), Be = x(() => R.value.map((N) => ({ row: N, inside: N.data.points.filter((Q) => Q.t >= ie.value && Q.t <= ae.value && Number.isFinite(X(N, Q))) }))), Ie = x(() => {
      const N = Be.value.flatMap(({ row: Q, inside: j }) => (j.length ? j : Q.data.points).map((ge) => X(Q, ge)));
      return Zk(Number.isFinite(_e.value) ? [_e.value, ...N] : N);
    }), Pe = (N) => T.value ? Number(N.toFixed(4)).toLocaleString("ko-KR", { maximumFractionDigits: 4 }) : `${Number(N.toFixed(2))}%`, Ne = x(() => Math.min(6, Math.max(1, 1 - Math.floor(Math.log10(Ie.value.step || 1))))), Me = x(() => Array.from({ length: Math.round((Ie.value.max - Ie.value.min) / Ie.value.step) + 1 }, (N, Q) => Number((Ie.value.min + Q * Ie.value.step).toFixed(4)))), ke = /* @__PURE__ */ F(null), G = /* @__PURE__ */ F(!1), ue = x(() => R.value.map((N) => N.sensorId).filter((N) => n.alarmBands.some((Q) => Q.sensorId === N))), se = x(() => G.value ? ue.value : []);
    function xe() {
      G.value = !G.value, ke.value = null;
    }
    const _ = x(() => se.value.length ? Xd + se.value.length * Xs : 0), w = x(() => o.value - s.bottom), C = x(() => i.value - s.right), A = x(() => w.value - _.value), L = (N) => N * u.value, W = (N) => O(N, `600 ${L(12)}px`);
    function le(N, Q, j) {
      const ge = [""];
      for (const Ve of N.split(" ")) {
        const Ue = ge.at(-1), Vt = Ue ? `${Ue} ${Ve}` : Ve;
        !Ue || W(Vt) <= Q || ge.length === j ? ge[ge.length - 1] = Vt : ge.push(Ve);
      }
      return ge.map((Ve) => {
        if (W(Ve) <= Q) return Ve;
        let Ue = Ve;
        for (; Ue.length > 1 && W(`${Ue}…`) > Q; ) Ue = Ue.slice(0, -1);
        return `${Ue}…`;
      });
    }
    const pe = x(() => {
      const N = Math.min(Yd, i.value * 0.2);
      return Object.fromEntries(R.value.map((Q) => [Q.sensorId, le(U(Q), N, 1)]));
    }), me = x(() => L(Object.values(pe.value).some((N) => N.length > 1) ? 34 : 19)), ne = x(() => Math.ceil(Math.max(0, ...Object.values(pe.value).flat().map(W))));
    Ae([ne, u], ([N]) => {
      s.right = N ? ms + N + L(28) + 2 : 4;
    }, { immediate: !0 });
    const Ce = x(() => Jk(ie.value, ae.value, Math.max(3, Math.min(8, Math.floor(a.value / 130))))), be = x(() => {
      const N = Ce.value.step < 6e4 ? 70 : 52;
      return Ce.value.ticks.filter((Q) => Se(Q) >= N && Se(Q) <= C.value - N + s.right);
    }), Re = (N) => d.value != null && Math.abs(Se(N) - Se(d.value)) < 130, Se = (N) => s.left + (N - ie.value) / (ae.value - ie.value || 1) * a.value, Le = (N) => s.top + (1 - (N - Ie.value.min) / (Ie.value.max - Ie.value.min || 1)) * (A.value - s.top), je = (N) => Ie.value.min + (1 - (N - s.top) / (A.value - s.top)) * (Ie.value.max - Ie.value.min), ze = (N) => {
      let Q = !1, j = null, ge = "", Ve = 1 / 0;
      if (N.data.dataSource === "data-v3") {
        const Ue = N.data.bucketSeconds != null ? N.data.bucketSeconds * 1e3 : Math.max((N.data.endMs - N.data.startMs + 1) / N.data.maxPoints, nA(N.data.points)), Vt = Math.ceil((N.data.intervalMs || 0) / Ue);
        Ve = Math.max(Ue * 1.6, Math.ceil(Vt * Ue) + 1);
      }
      for (const Ue of N.data.points) {
        if (!Number.isFinite(Ue.ma ?? Ue.value)) {
          Q = !1, j = null;
          continue;
        }
        ge += `${Q && Ue.t - j < Ve ? "L" : "M"}${Se(Ue.t).toFixed(1)},${Le(X(N, Ue)).toFixed(1)} `, Q = !0, j = Ue.t;
      }
      return ge;
    }, Je = (N) => `${Hr(N)}:${String(new Date(N).getSeconds()).padStart(2, "0")}`, ot = (N) => Ce.value.step < 6e4 ? Je(N) : Hr(N), yt = x(() => {
      const N = Be.value.map(({ row: ge, inside: Ve }) => {
        const Ue = Ve.at(-1);
        return Ue && { id: ge.sensorId, text: U(ge), lines: pe.value[ge.sensorId], from: Se(Ue.t), at: Le(X(ge, Ue)), color: ge.color, w: 0 };
      }).filter(Boolean), Q = me.value / 2, j = tA(N.map((ge) => ge.at), me.value + L(6), s.top + Q, A.value - Q);
      return N.map((ge, Ve) => ({ ...ge, y: j[Ve], h: L(ge.lines.length * 15 + 4), w: Math.max(...ge.lines.map(W)) + L(28) }));
    }), pt = x(() => Me.value.filter((N) => !(f.value != null && Math.abs(f.value - 5 - Le(N)) < 22))), mt = x(() => [...new Map(R.value.flatMap((N) => N.data.failures || []).map((N) => [N.t, N])).values()]), on = x(() => [...new Map(R.value.flatMap((N) => N.data.errors || []).map((N) => [`${N.t}-${N.code}`, N])).values()]), it = x(() => se.value.map((N, Q) => {
      const j = R.value.find((Ue) => Ue.sensorId === N), ge = n.alarmBands.filter((Ue) => Ue.sensorId === N).flatMap((Ue) => {
        const Vt = Math.max(Ue.start, ie.value), Ls = Math.min(Ue.end, ae.value);
        if (Ls < Vt) return [];
        const Ei = Se(Ls) - Se(Vt), Vs = Math.max(8, Ei), Io = `${Hr(Ue.start)} ~ ${Number.isFinite(Ue.end) ? Hr(Ue.end) : "진행 중"}`;
        return [{ key: Ue.start, x: Math.min(Se(Vt) - (Vs - Ei) / 2, C.value - Vs), w: Vs, period: Io }];
      }), Ve = U(j);
      return { id: N, text: Ve, short: le(Ve, Math.min(Yd, i.value * 0.2), 1)[0], color: j.color, y: A.value + Xd + Q * Xs, bars: ge };
    })), at = x(() => it.value.find((N) => N.id === ke.value)), Rt = x(() => (n.options.length ? n.options : n.rows.map((Q) => ({ id: Q.sensorId, label: Q.data.label, tagId: Q.data.tagId, unit: Q.data.unit }))).map((Q, j) => {
      var Ue;
      const ge = n.rows.find((Vt) => Vt.sensorId === Q.id), Ve = n.options.length ? n.selected.includes(Q.id) : !0;
      return {
        ...Q,
        on: Ve,
        alarm: y.value.has(Q.id),
        only: Ve && n.selected.length === 1,
        color: ((Ue = R.value.find((Vt) => Vt.sensorId === Q.id)) == null ? void 0 : Ue.color) || ZA,
        unit: (ge == null ? void 0 : ge.data.unit) || Q.unit,
        threshold: p.value ? null : ge == null ? void 0 : ge.data.threshold
      };
    })), H = /* @__PURE__ */ F(!1);
    xr(() => {
      H.value = !1;
    });
    const Z = x(() => d.value == null ? [] : R.value.map((N) => {
      const Q = N.data.points.filter((ge) => Number.isFinite(ge.value) && ge.t >= ie.value && ge.t <= ae.value);
      if (!Q.length) return null;
      const j = Q.reduce((ge, Ve) => Math.abs(Ve.t - d.value) < Math.abs(ge.t - d.value) ? Ve : ge);
      return { id: N.sensorId, label: N.data.label, color: N.color, unit: N.data.unit, point: j, percent: E(N, j), plot: X(N, j) };
    }).filter(Boolean)), Ye = x(() => {
      if (d.value == null) return null;
      const N = ot(d.value), Q = O(N, `600 ${L(12)}px`) + 16;
      return { text: N, w: Q, x: Math.max(s.left, Math.min(Se(d.value) - Q / 2, C.value - Q)) };
    }), lt = x(() => {
      if (f.value == null) return null;
      const N = T.value ? `${je(f.value).toFixed(Ne.value)} ${de.value}`.trim() : `${je(f.value).toFixed(1)}%`;
      return { text: N, w: O(N, `600 ${L(12)}px`) + 16 };
    });
    function ve(N) {
      const Q = N.currentTarget, j = Q.getScreenCTM();
      if (!j) return null;
      const ge = Q.createSVGPoint();
      return ge.x = N.clientX, ge.y = N.clientY, ge.matrixTransform(j.inverse());
    }
    const Ze = (N) => ie.value + (N - s.left) / a.value * (ae.value - ie.value), wt = () => {
      d.value = null, f.value = null;
    };
    function Qt() {
      Y.value = null, wt();
    }
    function ln(N) {
      R.value.length && (Y.value = Qk(Y.value, K(), N), wt());
    }
    const un = { ArrowLeft: "left", ArrowRight: "right", "+": "in", "=": "in", "-": "out", 0: "reset" };
    function Lt(N) {
      const Q = un[N.key];
      !Q || N.ctrlKey || N.metaKey || N.altKey || (N.preventDefault(), ln(Q));
    }
    function ur(N) {
      var Ve;
      const Q = (Ve = ve(N)) == null ? void 0 : Ve.x;
      if (!R.value.length || Q == null || Q < s.left || Q > C.value) return;
      const j = N.deltaMode === 1 ? 16 : 1;
      let ge;
      if (Math.abs(N.deltaX) > Math.abs(N.deltaY)) {
        if (!Y.value) return;
        ge = Vl(Y.value, K(), N.deltaX * j / a.value * (ae.value - ie.value));
      } else {
        if (!Y.value && N.deltaY >= 0) return;
        ge = yh(Y.value, K(), Ze(Q), Math.exp(N.deltaY * j * (N.ctrlKey ? 0.012 : 18e-4)));
      }
      N.preventDefault(), Y.value = ge, wt();
    }
    let ee = null;
    const B = /* @__PURE__ */ F(!1), V = /* @__PURE__ */ F(!1);
    function he(N) {
      var j, ge, Ve;
      if (!Y.value || N.button !== 0) return;
      const Q = (j = ve(N)) == null ? void 0 : j.x;
      Q != null && (ee = { chart: Q, view: Y.value }, B.value = !0, wt(), (Ve = (ge = N.currentTarget).setPointerCapture) == null || Ve.call(ge, N.pointerId));
    }
    function te() {
      ee = null, B.value = !1;
    }
    const we = /* @__PURE__ */ F(null), ut = /* @__PURE__ */ F(null), At = /* @__PURE__ */ F(null), Dr = /* @__PURE__ */ F(null);
    async function cr(N) {
      var Du, qu;
      const Q = (Du = ut.value) == null ? void 0 : Du.getBoundingClientRect(), j = (qu = we.value) == null ? void 0 : qu.getBoundingClientRect();
      if (!Q || !j) return;
      const ge = N.clientX - Q.left, Ve = N.clientY - Q.top;
      if (await rt(), !At.value) return;
      const Ue = At.value.offsetWidth, Vt = At.value.offsetHeight, Ls = C.value / u.value, Ei = s.top / u.value, Vs = A.value / u.value, Io = ge + el + Ue <= Ls ? ge + el : ge - el - Ue;
      Dr.value = {
        left: `${Q.left - j.left + Math.max(0, Math.min(Io, Ls - Ue))}px`,
        top: `${Q.top - j.top + Math.max(Ei, Math.min(Ve - Vt / 2, Vs - Vt))}px`
      };
    }
    function en(N) {
      if (!R.value.length) return;
      const Q = ve(N);
      if (!Q) return;
      if (ee) {
        Y.value = Vl(ee.view, K(), (ee.chart - Q.x) / a.value * (ee.view.end - ee.view.start));
        return;
      }
      if (Q.x < s.left || Q.x > C.value) {
        wt();
        return;
      }
      const j = Ze(Q.x), ge = R.value[0].data.points.filter((Ve) => Ve.t >= ie.value && Ve.t <= ae.value);
      d.value = ge.length ? ge.reduce((Ve, Ue) => Math.abs(Ue.t - j) < Math.abs(Ve.t - j) ? Ue : Ve).t : null, f.value = d.value != null && Q.y >= s.top && Q.y <= A.value ? Q.y : null, d.value != null && cr(N);
    }
    return (N, Q) => (v(), S("div", {
      ref_key: "root",
      ref: we,
      class: "multi-trend-chart"
    }, [
      (v(), ye(Si, {
        to: e.toolbarTarget,
        disabled: !e.toolbarTarget
      }, [
        m("div", rA, [
          oe(h(w2), {
            open: H.value,
            "onUpdate:open": Q[1] || (Q[1] = (j) => H.value = j),
            modal: !1
          }, {
            default: re(() => [
              oe(h(T2), {
                class: "trend-tags-trigger",
                "aria-label": "조회할 태그 선택"
              }, {
                default: re(() => [
                  Q[8] || (Q[8] = m("strong", null, "태그 선택", -1)),
                  m("em", null, [
                    m("b", null, $(Rt.value.filter((j) => j.on).length), 1),
                    qe(" / " + $(Rt.value.length), 1)
                  ]),
                  Q[9] || (Q[9] = m("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true"
                  }, [
                    m("path", { d: "m6 9 6 6 6-6" })
                  ], -1))
                ]),
                _: 1
              }),
              oe(h(A2), null, {
                default: re(() => [
                  oe(h(P2), {
                    class: "trend-tags-menu",
                    align: "start",
                    "side-offset": 4
                  }, {
                    default: re(() => [
                      (v(!0), S(ce, null, De(Rt.value, (j) => (v(), ye(h(b2), {
                        key: j.id,
                        class: "trend-tags-item",
                        "model-value": j.on,
                        title: j.only ? j.tagId + " · 태그는 한 개 이상 선택해야 합니다." : j.tagId,
                        onSelect: Q[0] || (Q[0] = dn(() => {
                        }, ["prevent"])),
                        "onUpdate:modelValue": (ge) => r("toggle", j.id)
                      }, {
                        default: re(() => [
                          m("i", {
                            style: Ct(j.on ? { background: j.color, borderColor: j.color } : null),
                            "aria-hidden": "true"
                          }, [
                            oe(h(C2), { class: "trend-tags-check" })
                          ], 4),
                          m("b", null, $(j.label), 1),
                          j.alarm ? (v(), S("em", sA, "알람")) : fe("", !0),
                          m("small", null, [
                            j.unit ? (v(), S(ce, { key: 0 }, [
                              qe("(" + $(h(fn)(j.unit)) + $(j.threshold != null ? " · 상한 " + j.threshold : "") + ")", 1)
                            ], 64)) : fe("", !0)
                          ])
                        ]),
                        _: 2
                      }, 1032, ["model-value", "title", "onUpdate:modelValue"]))), 128))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["open"]),
          ue.value.length ? (v(), S("button", {
            key: 0,
            type: "button",
            class: "trend-tags-trigger lanes-toggle",
            "aria-pressed": G.value,
            onClick: xe
          }, [...Q[10] || (Q[10] = [
            m("strong", null, "알람 구간", -1),
            m("i", { "aria-hidden": "true" }, null, -1)
          ])], 8, iA)) : fe("", !0),
          Number.isFinite(_e.value) ? (v(), S("span", aA, [
            Q[11] || (Q[11] = m("i", null, null, -1)),
            qe($(T.value ? `기준 ${Pe(_e.value)} ${de.value}`.trim() : "100% 기준"), 1)
          ])) : fe("", !0),
          R.value.length ? (v(), S("div", oA, [
            m("button", {
              type: "button",
              "aria-label": "축소",
              onClick: Q[2] || (Q[2] = (j) => ln("out"))
            }, "－"),
            m("button", {
              type: "button",
              "aria-label": "확대",
              onClick: Q[3] || (Q[3] = (j) => ln("in"))
            }, "＋"),
            m("button", {
              type: "button",
              class: "wide",
              onClick: Q[4] || (Q[4] = (j) => ln("reset"))
            }, "전체 기간")
          ])) : fe("", !0)
        ])
      ], 8, ["to", "disabled"])),
      R.value.length ? (v(), S("div", lA, [
        m("span", uA, $(T.value ? de.value ? `측정값 (${de.value})` : "측정값" : p.value ? "조회 기간 평균 대비 %" : "기준값 대비 %"), 1),
        Oe(N.$slots, "overlay", {}, void 0, !0)
      ])) : fe("", !0),
      R.value.length ? (v(), S("div", {
        key: 1,
        ref_key: "plot",
        ref: ut,
        class: "multi-trend-plot",
        style: Ct(it.value.length ? { minHeight: `${240 + it.value.length * 15}px` } : null)
      }, [
        (v(), S("svg", {
          ref_key: "svgElement",
          ref: l,
          viewBox: `0 0 ${i.value} ${o.value}`,
          class: Ge(["multi-trend-svg", { zoomed: Y.value, dragging: B.value, pressed: V.value }]),
          style: Ct({ "--px": u.value }),
          role: "img",
          tabindex: "0",
          onBlur: Q[6] || (Q[6] = (j) => V.value = !1),
          "aria-label": T.value ? "선택 센서 태그의 시간별 측정값 추이" : "선택 센서 태그의 시간별 기준값 대비 추이",
          "aria-describedby": e.summaryId || void 0,
          onKeydown: Lt,
          onWheel: ur,
          onPointerdown: Q[7] || (Q[7] = (j) => {
            V.value = !0, he(j);
          }),
          onPointermove: en,
          onPointerup: te,
          onPointercancel: te,
          onMouseleave: wt,
          onDblclick: Qt
        }, [
          m("defs", null, [
            m("pattern", {
              id: D,
              width: "6",
              height: "6",
              patternUnits: "userSpaceOnUse",
              patternTransform: "rotate(45)"
            }, [...Q[12] || (Q[12] = [
              m("rect", {
                width: "6",
                height: "6",
                fill: "light-dark(#e0c3c0, #361817)"
              }, null, -1),
              m("line", {
                x1: "0",
                y1: "0",
                x2: "0",
                y2: "6",
                stroke: "#e5534b",
                "stroke-opacity": ".6",
                "stroke-width": "2"
              }, null, -1)
            ])]),
            m("clipPath", { id: k }, [
              m("rect", {
                x: s.left,
                y: s.top - 6,
                width: a.value,
                height: A.value - s.top + 12
              }, null, 8, dA)
            ])
          ]),
          (v(!0), S(ce, null, De(Me.value, (j) => (v(), S("line", {
            key: `y-${j}`,
            x1: s.left,
            x2: C.value,
            y1: Le(j),
            y2: Le(j),
            class: "grid-line"
          }, null, 8, fA))), 128)),
          (v(!0), S(ce, null, De(be.value, (j) => (v(), S("g", {
            key: `x-${j}`
          }, [
            m("line", {
              x1: Se(j),
              x2: Se(j),
              y1: s.top,
              y2: w.value,
              class: "grid-line"
            }, null, 8, pA),
            Re(j) ? fe("", !0) : (v(), S("text", {
              key: 0,
              x: Se(j),
              y: o.value - 8,
              class: "axis-label",
              "text-anchor": "middle"
            }, $(ot(j)), 9, mA))
          ]))), 128)),
          m("g", {
            "clip-path": `url(#${k})`
          }, [
            Number.isFinite(_e.value) ? (v(), S("line", {
              key: 0,
              x1: s.left,
              x2: C.value,
              y1: Le(_e.value),
              y2: Le(_e.value),
              class: "threshold-line"
            }, null, 8, vA)) : fe("", !0),
            at.value ? (v(!0), S(ce, { key: 1 }, De(at.value.bars, (j) => (v(), S("rect", {
              key: `focus-${j.key}`,
              x: j.x,
              y: s.top,
              width: j.w,
              height: A.value - s.top,
              fill: at.value.color,
              "fill-opacity": ".13"
            }, null, 8, gA))), 128)) : fe("", !0),
            (v(!0), S(ce, null, De(R.value, (j) => (v(), S(ce, {
              key: `${j.sensorId}-bands`
            }, [
              (v(!0), S(ce, null, De(j.data.anomalyZones || [], (ge, Ve) => (v(), S("rect", {
                key: Ve,
                x: Se(ge[0]),
                y: s.top,
                width: Math.max(2, Se(ge[1]) - Se(ge[0])),
                height: A.value - s.top,
                fill: `url(#${D})`
              }, null, 8, yA))), 128))
            ], 64))), 128)),
            (v(!0), S(ce, null, De(R.value, (j) => (v(), S("path", {
              key: j.sensorId,
              d: ze(j),
              fill: "none",
              stroke: j.color,
              class: "series-line",
              opacity: at.value && at.value.id !== j.sensorId ? 0.18 : 1
            }, null, 8, bA))), 128)),
            (v(!0), S(ce, null, De(mt.value, (j) => (v(), S("line", {
              key: `fail-${j.t}`,
              x1: Se(j.t),
              x2: Se(j.t),
              y1: s.top,
              y2: A.value,
              stroke: "#e5534b",
              "stroke-width": "1.5",
              "stroke-dasharray": "5 4"
            }, [
              m("title", null, $(j.comp) + " 고장 · " + $(h(Hr)(j.t)), 1)
            ], 8, _A))), 128)),
            (v(!0), S(ce, null, De(on.value, (j, ge) => (v(), S("polygon", {
              key: `error-${ge}`,
              points: `${Se(j.t) - 4},${A.value - 8} ${Se(j.t) + 4},${A.value - 8} ${Se(j.t)},${A.value - 1}`,
              fill: "#e8a33d"
            }, [
              m("title", null, $(j.code) + " 오류 · " + $(h(Hr)(j.t)), 1)
            ], 8, IA))), 128))
          ], 8, hA),
          (v(!0), S(ce, null, De(pt.value, (j) => (v(), S("text", {
            key: `yl-${j}`,
            x: s.left + 5,
            y: Le(j) - 5,
            class: "axis-label y-label"
          }, $(Pe(j)), 9, wA))), 128)),
          (v(!0), S(ce, null, De(yt.value, (j) => (v(), S("g", {
            key: `tag-${j.id}`
          }, [
            m("title", null, $(j.text), 1),
            C.value - j.from > 8 ? (v(), S("line", {
              key: 0,
              x1: j.from + 4,
              x2: C.value,
              y1: j.at,
              y2: j.at,
              stroke: j.color,
              class: "end-guide"
            }, null, 8, SA)) : fe("", !0),
            m("polyline", {
              points: `${C.value},${j.at} ${C.value + ms - 3},${j.y}`,
              fill: "none",
              stroke: j.color,
              "stroke-width": "1.5"
            }, null, 8, PA),
            m("rect", {
              x: C.value + ms - 2,
              y: j.y - j.h / 2,
              width: j.w,
              height: j.h,
              rx: Math.min(j.h / 2, L(10)),
              class: "end-pill"
            }, null, 8, xA),
            m("circle", {
              cx: C.value + ms - 2 + L(11),
              cy: j.y,
              r: L(3),
              fill: j.color
            }, null, 8, CA),
            m("text", {
              y: j.y + L(4.2) - (j.lines.length - 1) * L(7.5),
              class: "end-label"
            }, [
              (v(!0), S(ce, null, De(j.lines, (ge, Ve) => (v(), S("tspan", {
                key: Ve,
                x: C.value + ms - 2 + L(20),
                dy: Ve ? L(15) : 0
              }, $(ge), 9, AA))), 128))
            ], 8, kA)
          ]))), 128)),
          it.value.length ? (v(), S("g", RA, [
            m("text", {
              x: s.left + 5,
              y: A.value + 18,
              class: "lane-title"
            }, "알람 구간", 8, TA),
            (v(!0), S(ce, null, De(it.value, (j) => (v(), S("g", {
              key: `lane-${j.id}`,
              class: "alarm-lane",
              onPointerenter: (ge) => ke.value = j.id,
              onPointerleave: Q[5] || (Q[5] = (ge) => ke.value = null)
            }, [
              m("title", null, $(j.text), 1),
              m("rect", {
                x: s.left,
                y: j.y,
                width: i.value - s.left,
                height: Xs,
                fill: "transparent"
              }, null, 8, MA),
              m("rect", {
                x: s.left,
                y: j.y + 4,
                width: a.value,
                height: Xs - 8,
                rx: "3",
                class: Ge(["lane-track", { active: ke.value === j.id }])
              }, null, 10, OA),
              (v(!0), S(ce, null, De(j.bars, (ge) => (v(), S("rect", {
                key: ge.key,
                x: ge.x,
                y: j.y + 4,
                width: ge.w,
                height: Xs - 8,
                rx: "3",
                fill: j.color
              }, [
                m("title", null, $(j.text) + " · " + $(ge.period), 1)
              ], 8, $A))), 128)),
              m("text", {
                x: C.value + ms,
                y: j.y + 15,
                class: "lane-label"
              }, $(j.short), 9, DA)
            ], 40, EA))), 128))
          ])) : fe("", !0),
          d.value != null ? (v(), S("g", qA, [
            m("line", {
              x1: Se(d.value),
              x2: Se(d.value),
              y1: s.top,
              y2: w.value,
              class: "cross-line"
            }, null, 8, BA),
            f.value != null ? (v(), S("line", {
              key: 0,
              x1: s.left,
              x2: C.value,
              y1: f.value,
              y2: f.value,
              class: "cross-line"
            }, null, 8, NA)) : fe("", !0),
            (v(!0), S(ce, null, De(Z.value, (j) => (v(), S("circle", {
              key: j.id,
              cx: Se(j.point.t),
              cy: Le(j.plot),
              r: "5",
              fill: "light-dark(#f5f5f8, #1e1e21)",
              stroke: j.color,
              "stroke-width": "3"
            }, null, 8, FA))), 128)),
            Ye.value ? (v(), S("g", LA, [
              m("rect", {
                x: Ye.value.x,
                y: w.value + 4,
                width: Ye.value.w,
                height: "24",
                rx: "5",
                class: "axis-tag"
              }, null, 8, VA),
              m("text", {
                x: Ye.value.x + Ye.value.w / 2,
                y: w.value + 21,
                class: "axis-tag-text",
                "text-anchor": "middle"
              }, $(Ye.value.text), 9, UA)
            ])) : fe("", !0),
            lt.value ? (v(), S("g", GA, [
              m("rect", {
                x: s.left,
                y: f.value - 12,
                width: lt.value.w,
                height: "24",
                rx: "5",
                class: "axis-tag"
              }, null, 8, HA),
              m("text", {
                x: s.left + lt.value.w / 2,
                y: f.value + 6,
                class: "axis-tag-text",
                "text-anchor": "middle"
              }, $(lt.value.text), 9, jA)
            ])) : fe("", !0)
          ])) : fe("", !0)
        ], 46, cA))
      ], 4)) : e.options.length && !e.selected.length ? (v(), S("div", zA, [...Q[13] || (Q[13] = [
        m("div", null, [
          m("h2", null, "그래프에 표시할 태그를 선택하세요."),
          m("p", null, "위의 ‘태그 선택’에서 고를 수 있습니다.")
        ], -1)
      ])])) : (v(), S("div", KA, "선택 기간에 비교할 센서 데이터가 없습니다.")),
      d.value != null && !at.value ? (v(), S("div", {
        key: 4,
        ref_key: "card",
        ref: At,
        class: "hover-card",
        style: Ct(Dr.value ?? { visibility: "hidden" })
      }, [
        m("strong", null, $(Je(d.value)), 1),
        (v(!0), S(ce, null, De(Z.value, (j) => (v(), S("div", {
          key: j.id
        }, [
          m("i", {
            style: Ct({ background: j.color })
          }, null, 4),
          m("span", null, $(j.label), 1),
          m("b", null, $(j.point.value.toFixed(1)) + " " + $(h(fn)(j.unit)), 1),
          T.value ? fe("", !0) : (v(), S("small", WA, $(j.percent.toFixed(1)) + "%", 1))
        ]))), 128))
      ], 4)) : fe("", !0)
    ], 512));
  }
}, Zd = /* @__PURE__ */ Ft(JA, [["__scopeId", "data-v-7075676a"]]), jr = 6e4, Ul = 60 * jr, tl = 24 * Ul, QA = [
  [{ key: "1m", label: "1분", ms: jr }, { key: "3m", label: "3분", ms: 3 * jr }, { key: "5m", label: "5분", ms: 5 * jr }, { key: "10m", label: "10분", ms: 10 * jr }, { key: "15m", label: "15분", ms: 15 * jr }, { key: "30m", label: "30분", ms: 30 * jr }],
  [{ key: "1h", label: "1시간", ms: Ul }, { key: "4h", label: "4시간", ms: 4 * Ul }],
  [{ key: "1d", label: "1일", ms: tl }, { key: "7d", label: "7일", ms: 7 * tl }, { key: "30d", label: "30일", ms: 30 * tl }]
], e3 = QA.flatMap((e, t) => e.map((n, r) => ({ ...n, groupStart: t > 0 && r === 0 }))), t3 = [1e3, 5e3, 1e4, 3e4];
function n3(e, t = 300) {
  const n = Date.parse(e.end) - Date.parse(e.start), r = [...t3, ...e3.map((s) => s.ms)];
  return r.find((s) => s * t >= n) ?? r.at(-1);
}
const r3 = { class: "trend-list-head" }, s3 = { key: 0 }, i3 = { class: "trend-list-filters" }, a3 = { class: "trend-list-search" }, o3 = ["aria-current", "title", "onClick"], l3 = ["aria-label"], u3 = { key: 0 }, c3 = {
  key: 0,
  class: "trend-list-empty"
}, d3 = {
  __name: "TrendEquipmentList",
  props: {
    equipment: { type: Array, required: !0 },
    modelValue: { type: String, default: "" },
    valueKey: { type: String, default: "equipmentId" },
    // alarmCounts: { [설비 키]: 진행 중 알람 수 }. 알람을 받지 못한 설비는 없다.
    alarmCounts: { type: Object, default: () => ({}) },
    open: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue", "update:open"],
  setup(e, { emit: t }) {
    const n = e, r = t, s = /* @__PURE__ */ F(""), i = /* @__PURE__ */ F(""), a = /* @__PURE__ */ F("id"), o = x(() => n.equipment.find((b) => b[n.valueKey] === n.modelValue)), l = x(() => [{ value: "", label: "전체 공장" }, ...Ta(n.equipment).plants.map((b) => ({ value: b.value, label: b.value }))]), u = (b) => n.alarmCounts[b[n.valueKey]] || 0, c = x(() => {
      const b = Ta(n.equipment, { plant: s.value, search: i.value }).items, P = mh(b, "id:asc", { value: (I) => I.displayEquipmentId || I.equipmentId });
      return a.value === "alarm" ? P.sort((I, R) => u(R) - u(I)) : P;
    }), d = (b) => b.name ? b.name.replace(new RegExp("(?<=[가-힣][^()]*?)\\s*\\([^()가-힣]*\\)$"), "") : b.equipmentId;
    let f = !1;
    Ae(o, (b) => {
      b && !f && (f = !0, s.value = Ra(b));
    }, { immediate: !0 });
    const p = /* @__PURE__ */ F(null);
    function y() {
      var I;
      const b = p.value, P = (I = b == null ? void 0 : b.querySelector('[aria-current="true"]')) == null ? void 0 : I.closest("li");
      P && (P.offsetTop < b.scrollTop || P.offsetTop + P.offsetHeight > b.scrollTop + b.clientHeight) && (b.scrollTop = P.offsetTop);
    }
    Ae([() => n.modelValue, () => n.open, () => n.equipment.length], () => rt(y)), It(y);
    const g = (b) => {
      b[n.valueKey] !== n.modelValue && r("update:modelValue", b[n.valueKey]);
    };
    return (b, P) => (v(), S("section", {
      class: Ge(["panel trend-list", { closed: !e.open }]),
      "aria-label": "설비 목록"
    }, [
      m("div", r3, [
        e.open ? (v(), S("p", s3, "총 " + $(c.value.length) + "대", 1)) : fe("", !0),
        oe(h(_r), {
          variant: "ghost",
          size: "icon-sm",
          type: "button",
          class: "icon-button trend-list-toggle",
          "aria-expanded": e.open,
          "aria-label": e.open ? "설비 목록 접기" : "설비 목록 펼치기",
          title: e.open ? "설비 목록 접기" : "설비 목록 펼치기",
          onClick: P[0] || (P[0] = (I) => r("update:open", !e.open))
        }, {
          default: re(() => [
            oe(_t, {
              name: "chevron",
              size: 16
            })
          ]),
          _: 1
        }, 8, ["aria-expanded", "aria-label", "title"])
      ]),
      e.open ? (v(), S(ce, { key: 0 }, [
        m("div", i3, [
          oe(h(Kt), {
            modelValue: s.value,
            "onUpdate:modelValue": P[1] || (P[1] = (I) => s.value = I),
            "aria-label": "공장",
            options: l.value
          }, null, 8, ["modelValue", "options"]),
          oe(h(Kt), {
            modelValue: a.value,
            "onUpdate:modelValue": P[2] || (P[2] = (I) => a.value = I),
            "aria-label": "설비 정렬",
            options: [{ value: "id", label: "ID순" }, { value: "alarm", label: "알람순" }]
          }, null, 8, ["modelValue"]),
          m("label", a3, [
            oe(_t, {
              name: "search",
              size: 16
            }),
            oe(h(Mu), {
              modelValue: i.value,
              "onUpdate:modelValue": P[3] || (P[3] = (I) => i.value = I),
              type: "search",
              "aria-label": "설비 검색",
              autocomplete: "off",
              spellcheck: "false",
              placeholder: "설비 ID · 설비명 검색",
              onInput: P[4] || (P[4] = (I) => i.value = I.target.value)
            }, null, 8, ["modelValue"])
          ])
        ]),
        m("ul", {
          ref_key: "box",
          ref: p,
          class: "trend-list-items"
        }, [
          (v(!0), S(ce, null, De(c.value, (I) => (v(), S("li", {
            key: I.equipmentId
          }, [
            m("button", {
              type: "button",
              class: Ge(["trend-list-item", { selected: I[e.valueKey] === e.modelValue }]),
              "aria-current": I[e.valueKey] === e.modelValue ? "true" : void 0,
              title: I.name,
              onClick: (R) => g(I)
            }, [
              m("strong", null, $(d(I)), 1),
              u(I) ? (v(), S("span", {
                key: 0,
                class: "trend-list-alarm",
                "aria-label": `진행 중 알람 ${u(I)}건`
              }, $(u(I)), 9, l3)) : fe("", !0),
              m("small", null, [
                s.value ? fe("", !0) : (v(), S("span", u3, $(h(Ra)(I)), 1)),
                m("b", null, $(I.displayEquipmentId || I.equipmentId), 1)
              ])
            ], 10, o3)
          ]))), 128))
        ], 512),
        c.value.length ? fe("", !0) : (v(), S("p", c3, "일치하는 설비가 없습니다."))
      ], 64)) : fe("", !0)
    ], 2));
  }
}, f3 = /* @__PURE__ */ Ft(d3, [["__scopeId", "data-v-85531224"]]), p3 = { class: "trend-datetime" }, m3 = { class: "datetime-label" }, h3 = ["aria-label", "aria-expanded", "aria-invalid", "aria-describedby"], v3 = ["aria-label"], g3 = { class: "calendar-head" }, y3 = { class: "calendar-weekdays" }, b3 = { class: "calendar-days" }, _3 = ["aria-label", "aria-pressed", "onClick"], I3 = { key: 1 }, w3 = { class: "calendar-time" }, S3 = { class: "calendar-footer" }, P3 = {
  __name: "TrendDateTimePicker",
  props: { modelValue: { type: String, default: "" }, label: { type: String, required: !0 }, error: { type: String, default: "" } },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, r = `datetime-error-${Sr()}`, s = t, i = /* @__PURE__ */ F(null), a = /* @__PURE__ */ F(null), o = /* @__PURE__ */ F(!1), l = /* @__PURE__ */ F({ top: 0, left: 0 }), u = /* @__PURE__ */ F(""), c = /* @__PURE__ */ F(0), d = /* @__PURE__ */ F(0), f = /* @__PURE__ */ F(/* @__PURE__ */ new Date()), p = ["일", "월", "화", "수", "목", "금", "토"], y = Array.from({ length: 24 }, (ae, k) => k), g = Array.from({ length: 60 }, (ae, k) => k), b = (ae) => String(ae).padStart(2, "0"), P = (ae) => {
      const [k, D, E] = ae.split("-").map(Number);
      return new Date(k, D - 1, E);
    };
    function I() {
      const ae = n.modelValue, k = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(ae) && Number.isFinite(+new Date(ae)) ? ae : "2015-09-02T12:00", [D, E = "12:00"] = k.split("T");
      u.value = D, c.value = Number(E.slice(0, 2)) || 0, d.value = Number(E.slice(3, 5)) || 0, f.value = P(D);
    }
    Ae(() => n.modelValue, () => {
      o.value || I();
    }, { immediate: !0 });
    const R = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }), T = x(() => {
      if (!n.modelValue) return "날짜와 시간 선택";
      const ae = new Date(n.modelValue);
      return Number.isFinite(+ae) ? R.format(ae) : n.modelValue;
    }), U = x(() => `${f.value.getFullYear()}년 ${f.value.getMonth() + 1}월`), J = x(() => {
      const ae = f.value.getFullYear(), k = f.value.getMonth(), D = new Date(ae, k, 1).getDay(), E = new Date(ae, k + 1, 0).getDate();
      return Array.from({ length: Math.ceil((D + E) / 7) * 7 }, (X, _e) => {
        const de = _e - D + 1;
        return de > 0 && de <= E ? { day: de, value: `${ae}-${b(k + 1)}-${b(de)}` } : null;
      });
    });
    function O() {
      if (!i.value || !a.value) return;
      const ae = i.value.getBoundingClientRect(), k = a.value.offsetWidth, D = a.value.offsetHeight, E = Math.max(12, Math.min(ae.left, window.innerWidth - k - 12)), _e = window.innerHeight - ae.bottom >= D + 12 ? ae.bottom + 8 : Math.max(12, ae.top - D - 8);
      l.value = { top: _e, left: E };
    }
    function M(ae = !1) {
      o.value = !1, window.removeEventListener("resize", O), window.removeEventListener("scroll", O, !0), document.removeEventListener("pointerdown", z), document.removeEventListener("keydown", q), ae && rt(() => {
        var k;
        return (k = i.value) == null ? void 0 : k.focus();
      });
    }
    function z(ae) {
      var k, D, E, X, _e;
      (k = a.value) != null && k.querySelector(".ui-select[aria-expanded=true]") || (E = (D = ae.target).closest) != null && E.call(D, "[data-slot=select-content]") || !((X = i.value) != null && X.contains(ae.target)) && !((_e = a.value) != null && _e.contains(ae.target)) && M();
    }
    function q(ae) {
      ae.key === "Escape" && M(!0);
    }
    async function K() {
      var ae, k;
      if (o.value) {
        M(!0);
        return;
      }
      I(), o.value = !0, await rt(), O(), window.addEventListener("resize", O), window.addEventListener("scroll", O, !0), document.addEventListener("pointerdown", z), document.addEventListener("keydown", q), (k = (ae = a.value) == null ? void 0 : ae.querySelector(".selected-day")) == null || k.focus();
    }
    function Y(ae) {
      f.value = new Date(f.value.getFullYear(), f.value.getMonth() + ae, 1);
    }
    function ie() {
      s("update:modelValue", `${u.value}T${b(c.value)}:${b(d.value)}`), M(!0);
    }
    return Jt(() => M()), xr(() => M()), (ae, k) => (v(), S("div", p3, [
      m("span", m3, $(e.label), 1),
      m("button", {
        ref_key: "trigger",
        ref: i,
        type: "button",
        class: "datetime-trigger",
        "aria-label": `${e.label}: ${T.value}`,
        "aria-haspopup": "dialog",
        "aria-expanded": o.value,
        "aria-invalid": e.error ? "true" : void 0,
        "aria-describedby": e.error ? r : void 0,
        onClick: K
      }, [
        m("span", null, $(T.value), 1),
        k[4] || (k[4] = m("svg", {
          width: "17",
          height: "17",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.8",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true"
        }, [
          m("rect", {
            x: "3",
            y: "5",
            width: "18",
            height: "16",
            rx: "2"
          }),
          m("path", { d: "M7 3v4 M17 3v4 M3 10h18" })
        ], -1))
      ], 8, h3),
      e.error ? (v(), S("p", {
        key: 0,
        id: r,
        class: "field-error",
        role: "alert"
      }, $(e.error), 1)) : fe("", !0),
      (v(), ye(Si, { to: "body" }, [
        o.value ? (v(), S("div", {
          key: 0,
          ref_key: "popup",
          ref: a,
          class: "datetime-popup",
          style: Ct({ top: `${l.value.top}px`, left: `${l.value.left}px` }),
          role: "dialog",
          "aria-label": `${e.label} 선택`
        }, [
          m("div", g3, [
            m("strong", null, $(U.value), 1),
            m("div", null, [
              m("button", {
                type: "button",
                "aria-label": "이전 달",
                onClick: k[0] || (k[0] = (D) => Y(-1))
              }, "‹"),
              m("button", {
                type: "button",
                "aria-label": "다음 달",
                onClick: k[1] || (k[1] = (D) => Y(1))
              }, "›")
            ])
          ]),
          m("div", y3, [
            (v(), S(ce, null, De(p, (D) => m("span", { key: D }, $(D), 1)), 64))
          ]),
          m("div", b3, [
            (v(!0), S(ce, null, De(J.value, (D, E) => (v(), S(ce, { key: E }, [
              D ? (v(), S("button", {
                key: 0,
                type: "button",
                class: Ge({ "selected-day": u.value === D.value }),
                "aria-label": `${D.value} 선택`,
                "aria-pressed": u.value === D.value,
                onClick: (X) => u.value = D.value
              }, $(D.day), 11, _3)) : (v(), S("span", I3))
            ], 64))), 128))
          ]),
          m("div", w3, [
            k[7] || (k[7] = m("span", null, "시간", -1)),
            m("label", null, [
              k[5] || (k[5] = m("span", { class: "sr-only" }, "시", -1)),
              oe(h(Kt), {
                modelValue: c.value,
                "onUpdate:modelValue": k[2] || (k[2] = (D) => c.value = D),
                "aria-label": "시",
                options: h(y).map((D) => ({ value: D, label: b(D) }))
              }, null, 8, ["modelValue", "options"])
            ]),
            k[8] || (k[8] = m("b", null, ":", -1)),
            m("label", null, [
              k[6] || (k[6] = m("span", { class: "sr-only" }, "분", -1)),
              oe(h(Kt), {
                modelValue: d.value,
                "onUpdate:modelValue": k[3] || (k[3] = (D) => d.value = D),
                "aria-label": "분",
                options: h(g).map((D) => ({ value: D, label: b(D) }))
              }, null, 8, ["modelValue", "options"])
            ])
          ]),
          m("div", S3, [
            m("span", null, $(h(R).format(/* @__PURE__ */ new Date(`${u.value}T${b(c.value)}:${b(d.value)}`))), 1),
            m("button", {
              type: "button",
              onClick: ie
            }, "적용")
          ])
        ], 12, v3)) : fe("", !0)
      ]))
    ]));
  }
}, Jd = /* @__PURE__ */ Ft(P3, [["__scopeId", "data-v-7e42943f"]]), x3 = /* @__PURE__ */ ru("ui", {
  // agentDraft: AI 진단 입력창에 쓰던 질문. 패널을 닫았다 열어도 남긴다.
  state: () => ({ toast: "", agentDraft: "", agentContextOpen: !0, agentTagsOpen: !1, reportListOpen: !0, trendListOpen: !0, reviewBadge: 0, pendingSignups: "", alarmSummary: { criticalCount: 0, warningCount: 0, infoCount: 0 }, tick: 0 }),
  actions: {
    // 토스트는 4초 보이고, 마우스를 올린 동안에는 남긴다.
    say(e) {
      this.toast = e, this.hideLater();
    },
    holdToast() {
      clearTimeout(this._t);
    },
    hideLater() {
      clearTimeout(this._t), this._t = setTimeout(() => this.toast = "", 4e3);
    },
    bump() {
      this.tick++;
    },
    // 설정 아이콘의 가입 승인 대기 표시. 첫 쪽보다 많으면 '+'를 붙인다.
    setPendingSignups(e) {
      var n;
      const t = ((n = e == null ? void 0 : e.items) == null ? void 0 : n.length) || 0;
      this.pendingSignups = t ? `${t}${e.has_next ? "+" : ""}` : "";
    }
  }
}), C3 = ["open"], k3 = { class: "name" }, A3 = { class: "trend" }, R3 = { class: "body" }, T3 = {
  key: 0,
  class: "note"
}, E3 = {
  key: 0,
  class: "event"
}, nl = 3, M3 = {
  __name: "TrendTagCard",
  props: {
    label: { type: String, default: "" },
    tagId: { type: String, required: !0 },
    // 조회한 시계열에서 계산한 값: { minimum, maximum, missingCount, unit }
    summary: { type: Object, required: !0 },
    analysis: { type: Object, default: null },
    // 차트에 칠한 AE 이상 감지 구간 [{ start, end }] (ms, 진행 중이면 end = Infinity)
    spans: { type: Array, default: () => [] },
    spanState: { type: String, default: "ready" },
    // loading | error | ready
    open: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, n = (f) => Number.isFinite(f) ? f.toLocaleString("ko-KR", { maximumFractionDigits: 2 }) : "—", r = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }), s = (f) => r.format(new Date(f)), i = x(() => {
      var f;
      return ((f = t.analysis) == null ? void 0 : f.unit) || t.summary.unit || "";
    }), a = x(() => {
      var f;
      return !!((f = t.analysis) != null && f.errorCode);
    }), o = x(() => a.value ? null : t.analysis), l = x(() => {
      if (!o.value) return null;
      const f = { rising: ["↗", "상승"], falling: ["↘", "하강"], stable: ["→", "안정"] }[o.value.direction];
      if (!f) return { key: "unknown", text: "추세 판단 보류", slope: "" };
      const p = o.value.slopePerHour;
      return {
        key: o.value.direction,
        text: `${f[0]} ${f[1]}`,
        slope: Number.isFinite(p) ? `시간당 ${p > 0 ? "+" : ""}${n(p)} ${i.value}` : ""
      };
    }), u = x(() => {
      var P;
      const f = o.value, p = f || { min: t.summary.minimum, max: t.summary.maximum, missingCount: t.summary.missingCount }, y = [];
      f && y.push(["평균", `${n(f.mean)} ${i.value}`]), y.push(["최소 ~ 최대", `${n(p.min)} ~ ${n(p.max)} ${i.value}`]);
      const g = Number.isFinite(f == null ? void 0 : f.lowerLimit) ? f.lowerLimit : null, b = Number.isFinite(f == null ? void 0 : f.upperLimit) ? f.upperLimit : null;
      if (g !== null || b !== null) {
        const I = g === null ? `${n(b)} ${i.value} 이하` : b === null ? `${n(g)} ${i.value} 이상` : `${n(g)} ~ ${n(b)} ${i.value}`;
        y.push(["정상 범위", f.limitBasis ? `${I} (${f.limitBasis})` : I]);
      }
      return (P = l.value) != null && P.slope && y.push(["변화 속도", l.value.slope]), p.missingCount && y.push(["결측", `${n(p.missingCount)}건`]), y;
    }), c = x(() => {
      var y;
      const f = (((y = o.value) == null ? void 0 : y.anomalyZones) || []).filter((g) => g.kind !== "ae_alarm").map((g) => ({
        kind: "limit",
        start: Date.parse(g.start),
        title: g.kind === "above_upper" ? "상한 초과" : "하한 미만",
        when: g.end && g.end !== g.start ? `${s(g.start)} ~ ${s(g.end)}` : s(g.start),
        extra: Number.isFinite(g.extreme) ? `${g.kind === "above_upper" ? "최고" : "최저"} ${n(g.extreme)}` : ""
      })), p = t.spans.map((g) => ({
        kind: "ae",
        start: g.start,
        title: "AE 이상 감지",
        when: `${s(g.start)} ~ ${Number.isFinite(g.end) ? s(g.end) : "진행 중"}`,
        extra: ""
      }));
      return [...f, ...p].sort((g, b) => b.start - g.start);
    }), d = x(() => {
      var g;
      if (a.value) return { alert: !0, text: "해석 실패" };
      const f = ((g = o.value) == null ? void 0 : g.anomalyCount) ?? 0, p = [];
      return f && p.push(`기준 이탈 총 ${f}회`), t.spanState === "loading" ? p.push("AE 감지 조회 중") : t.spanState === "error" ? p.push("AE 감지 조회 실패") : t.spans.some((b) => !Number.isFinite(b.end)) ? p.push("AE 이상 감지 진행 중") : t.spans.length && p.push(`AE 이상 감지 ${t.spans.length}회`), { alert: !!(f || t.spans.length), text: p.join(" · ") || (o.value ? "이상 없음" : "AE 감지 없음") };
    });
    return (f, p) => {
      var y;
      return v(), S("details", {
        class: "tag-row",
        open: e.open
      }, [
        m("summary", null, [
          m("span", k3, [
            qe($(e.label), 1),
            m("small", null, $(e.tagId), 1)
          ]),
          m("span", A3, $((y = l.value) == null ? void 0 : y.text), 1),
          m("span", {
            class: Ge(["verdict", { alert: d.value.alert }])
          }, $(d.value.text), 3)
        ]),
        m("div", R3, [
          a.value ? (v(), S("p", T3, "이 태그는 추이 해석에 실패했습니다. (" + $(e.analysis.errorCode) + ")", 1)) : fe("", !0),
          m("dl", null, [
            (v(!0), S(ce, null, De(u.value, ([g, b]) => (v(), S(ce, { key: g }, [
              m("dt", null, $(g), 1),
              m("dd", null, $(b), 1)
            ], 64))), 128)),
            c.value.length ? (v(), S(ce, { key: 0 }, [
              p[0] || (p[0] = m("dt", null, "이상 구간", -1)),
              m("dd", null, [
                (v(!0), S(ce, null, De(c.value.slice(0, nl), (g) => (v(), S("span", {
                  key: g.kind + g.start,
                  class: "event"
                }, [
                  qe($(g.title) + " ", 1),
                  m("em", null, [
                    qe($(g.when), 1),
                    g.extra ? (v(), S(ce, { key: 0 }, [
                      qe(" · " + $(g.extra), 1)
                    ], 64)) : fe("", !0)
                  ])
                ]))), 128)),
                c.value.length > nl ? (v(), S("span", E3, [
                  m("em", null, "외 " + $(c.value.length - nl) + "건", 1)
                ])) : fe("", !0)
              ])
            ], 64)) : fe("", !0)
          ])
        ])
      ], 8, C3);
    };
  }
}, O3 = /* @__PURE__ */ Ft(M3, [["__scopeId", "data-v-86c31ed7"]]), $3 = { class: "trend-analysis-panel" }, D3 = {
  key: 0,
  class: "panel-status",
  role: "status"
}, q3 = {
  key: 1,
  class: "panel-status"
}, B3 = {
  key: 2,
  class: "panel-status",
  role: "alert"
}, N3 = {
  key: 3,
  class: "panel-limits"
}, F3 = {
  __name: "TrendAnalysisPanel",
  props: {
    equipmentKey: { type: String, required: !0 },
    start: { type: String, required: !0 },
    end: { type: String, required: !0 },
    rows: { type: Array, required: !0 },
    labels: { type: Object, required: !0 },
    bands: { type: Array, default: () => [] },
    bandState: { type: String, default: "ready" }
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ F("loading"), r = /* @__PURE__ */ F([]), s = x(() => t.rows.map((u) => u.data.tagId).join(","));
    let i = 0;
    async function a() {
      const u = ++i;
      if (n.value = "loading", r.value = [], !s.value) return;
      const c = s.value.split(",");
      console.info("[trend] analysis lookup started", { tag_count: c.length });
      try {
        const d = await Es.trendAnalysis({ equipmentKey: t.equipmentKey, tagIds: c, start: t.start, end: t.end });
        if (u !== i) return;
        if (!Array.isArray(d == null ? void 0 : d.items)) throw new Error("INVALID_RESPONSE");
        r.value = d.items, n.value = "ready", console.info("[trend] analysis lookup completed", { item_count: d.items.length });
      } catch (d) {
        if (u !== i) return;
        n.value = d.status === 404 ? "pending" : "error", console.warn("[trend] analysis lookup failed", { status: d.status, error_code: d.code || d.name });
      }
    }
    Ae(() => [t.equipmentKey, t.start, t.end, s.value], a, { immediate: !0 }), Jt(() => {
      i++;
    });
    const o = (u) => r.value.find((c) => c.tagId === u) || null, l = x(() => [...new Set(r.value.flatMap((u) => u.limitations || []))]);
    return (u, c) => (v(), S("div", $3, [
      n.value === "loading" ? (v(), S("p", D3, "추이를 해석하는 중입니다.")) : n.value === "pending" ? (v(), S("p", q3, "추이 해석은 아직 연결 전입니다. 조회한 값과 AE 이상 감지만 표시합니다.")) : n.value === "error" ? (v(), S("p", B3, [
        c[0] || (c[0] = qe("추이 해석을 불러오지 못했습니다. ", -1)),
        m("button", {
          type: "button",
          onClick: a
        }, "다시 시도")
      ])) : fe("", !0),
      (v(!0), S(ce, null, De(e.rows, (d, f) => (v(), ye(O3, {
        key: d.sensorId,
        open: f === 0,
        label: e.labels[d.sensorId],
        "tag-id": d.data.tagId,
        summary: { ...d.data.analysis, missingCount: d.data.missingCount },
        analysis: o(d.data.tagId),
        spans: e.bands.filter((p) => p.sensorId === d.sensorId),
        "span-state": e.bandState
      }, null, 8, ["open", "label", "tag-id", "summary", "analysis", "spans", "span-state"]))), 128)),
      l.value.length ? (v(), S("ul", N3, [
        (v(!0), S(ce, null, De(l.value, (d) => (v(), S("li", { key: d }, $(d), 1))), 128))
      ])) : fe("", !0)
    ]));
  }
}, L3 = /* @__PURE__ */ Ft(F3, [["__scopeId", "data-v-9612591f"]]);
function V3(e, t, n) {
  const r = e.flatMap((i) => {
    const a = t.get(i.tag_id);
    if (i.ended_at == null && n && !n.has(i.alarm_id)) return [];
    const o = Date.parse(i.started_at), l = i.ended_at == null ? 1 / 0 : Date.parse(i.ended_at);
    return a && Number.isFinite(o) && l > o ? [{ sensorId: a, start: o, end: l }] : [];
  }).sort((i, a) => i.start - a.start), s = /* @__PURE__ */ new Map();
  for (const i of r) {
    const a = s.get(i.sensorId) ?? s.set(i.sensorId, []).get(i.sensorId), o = a.at(-1);
    o && i.start <= o.end ? o.end = Math.max(o.end, i.end) : a.push(i);
  }
  return [...s.values()].flat();
}
const U3 = ["data-chat-screen-summary"], G3 = {
  key: 0,
  class: "panel trend-pick trend-status"
}, H3 = {
  class: "empty-orb",
  "aria-hidden": "true"
}, j3 = {
  key: 1,
  class: "panel trend-card"
}, z3 = { class: "trend-card-head" }, K3 = { class: "trend-title" }, W3 = { class: "trend-period" }, X3 = { class: "trend-quick-box" }, Y3 = {
  class: "trend-quick",
  role: "group",
  "aria-label": "최근 기간 선택"
}, Z3 = ["aria-pressed", "onClick"], J3 = {
  key: 0,
  class: "field-error",
  role: "alert"
}, Q3 = {
  key: 1,
  class: "panel trend-status",
  role: "status"
}, eR = {
  key: 2,
  class: "trend-error trend-status",
  role: "alert"
}, tR = {
  key: 3,
  class: "trend-chart-workspace"
}, nR = { class: "trend-chart-visual" }, rR = {
  key: 4,
  class: "panel trend-status"
}, sR = {
  key: 5,
  class: "panel trend-status"
}, iR = { class: "trend-chart-workspace" }, aR = {
  key: 0,
  class: "notice",
  role: "status"
}, oR = { class: "trend-chart-visual" }, lR = {
  class: "trend-stats",
  "aria-label": "조회 요약"
}, uR = { class: "trend-foot" }, cR = { class: "trend-summary-table" }, dR = { class: "trend-insight-bar" }, fR = ["aria-expanded"], pR = {
  key: 0,
  class: "chart-legend"
}, mR = { class: "trend-detail-content" }, hR = { key: 0 }, vR = {
  key: 0,
  class: "trend-event-list"
}, gR = { class: "trend-event-time" }, yR = { key: 1 }, bR = 1e3, _R = {
  __name: "TrendView",
  setup(e) {
    const t = xi(), n = Ds(), r = Ri(), s = x3(), i = Ti(), a = /* @__PURE__ */ F(""), o = /* @__PURE__ */ F("vibration"), l = /* @__PURE__ */ F(["vibration"]), u = /* @__PURE__ */ F(Ir().start), c = /* @__PURE__ */ F($l), d = /* @__PURE__ */ F({}), f = /* @__PURE__ */ F(!1), p = /* @__PURE__ */ F(""), y = /* @__PURE__ */ F(!1), g = /* @__PURE__ */ F({ field: "", message: "" }), b = /* @__PURE__ */ F([]), P = /* @__PURE__ */ F(!1), I = /* @__PURE__ */ F(null), R = /* @__PURE__ */ F(null), T = /* @__PURE__ */ F(!1), U = /* @__PURE__ */ F(null);
    xr(() => {
      y.value = !1, T.value = !1, je.value = !1;
    });
    function J() {
      var B;
      T.value = !1, (B = U.value) == null || B.focus();
    }
    function O() {
      T.value = !T.value;
    }
    Ae(y, (B) => {
      B && (T.value = !1);
    }), Ae(y, async (B) => {
      var V;
      await rt(), (V = B ? R.value : I.value) == null || V.focus();
    });
    const M = x(() => r.dataSource === "data-v3"), z = (B) => M.value ? HI(r.equipment.find((V) => V.equipmentId === B)) : ui, q = () => ta() || Ir(), K = () => Qn(String(t.query.equip_id || "")), Y = () => ({ start: String(t.query.start || q().start), end: String(t.query.end || q().end) }), ie = x(() => z(K())), ae = x(() => {
      var he;
      const B = K(), V = ((he = r.equipment.find((te) => te.equipmentId === B)) == null ? void 0 : he.sensors) || [];
      return Object.entries(ie.value).map(([te, we]) => {
        var ut;
        return {
          id: te,
          label: we,
          tagId: M.value ? te : Wm(B, te).tagId,
          unit: M.value && ((ut = V.find((At) => At.sensorId === te)) == null ? void 0 : ut.unit) || ""
        };
      });
    }), k = x({ get: () => M.value ? a.value : Xr(a.value), set: (B) => {
      a.value = M.value ? B : Qn(B), l.value = A(B), o.value = l.value[0] || "";
    } }), D = x(() => b.value.includes(o.value) ? o.value : b.value[0]), E = x(() => d.value[D.value] || null), X = x(() => b.value.map((B) => ({ sensorId: B, data: d.value[B] })).filter((B) => B.data)), _e = x(() => X.value.some((B) => {
      var V;
      return (V = B.data.points) == null ? void 0 : V.some((he) => Number.isFinite(he.ma ?? he.value));
    })), de = `trend-summary-${Sr()}`, Be = x(() => eA(X.value)), Ie = x(() => r.alarms.find((B) => B.alarmId === t.query.alarm_id && B.equipmentId === a.value) || r.alarms.find((B) => B.equipmentId === a.value && B.sensorId === o.value)), Pe = x(() => t.query.view === "compare" && Ie.value), Ne = x(() => ({ start: u.value, end: c.value })), Me = (B) => {
      var V;
      return ((V = r.equipment.find((he) => he.equipmentId === B)) == null ? void 0 : V.displayEquipmentId) || B;
    }, ke = x(() => {
      var B;
      return ((B = r.equipment.find((V) => V.equipmentId === K())) == null ? void 0 : B.name) || K();
    }), G = x(() => {
      if (!K()) return "트렌드 화면에서 설비를 선택해 주세요.";
      const { start: B, end: V } = Y(), he = `트렌드 · ${ke.value} · ${B.replace("T", " ")} ~ ${V.replace("T", " ")}`;
      return f.value ? `${he}. 데이터를 불러오는 중입니다.` : p.value ? `${he}. 시계열 데이터를 불러오지 못했습니다.` : _e.value ? `${he}. 표시 중인 태그는 ${X.value.map((te) => te.sensorId).join(", ")}입니다.` : `${he}. 표시할 시계열 데이터가 없습니다.`;
    }), ue = x(() => X.value.reduce((B, V) => B + V.data.points.filter((he) => (he.ma ?? he.value) > V.data.threshold).length, 0)), se = x(() => X.value.reduce((B, V) => {
      var he;
      return B + (((he = V.data.anomalyZones) == null ? void 0 : he.length) || 0);
    }, 0)), xe = x(() => X.value.reduce((B, V) => B + V.data.points.length, 0)), _ = x(() => {
      const { start: B, end: V } = Y();
      return b.value.flatMap((he) => JI(r.alarms, K(), he, B, V).map((te) => ({ ...te, sensorId: he }))).sort((he, te) => new Date(te.occurredAt) - new Date(he.occurredAt));
    }), w = x(() => a.value === K() && u.value === Y().start && c.value === Y().end && (P.value || l.value.join(",") === L().join(",")));
    function C(B) {
      const V = r.equipment.find((he) => he.equipmentId === B);
      return !M.value || !V || !i.alarms ? [] : Bw(ci(i.alarms, { plant: V.plant, equip_id: V.displayEquipmentId }), V.sensors || []).slice(0, qw);
    }
    function A(B) {
      const V = C(B);
      return M.value ? V : Object.keys(ui).slice(0, 1);
    }
    function L() {
      const B = String(t.query.sensor || ""), V = !t.query.sensor && !t.query.tags ? C(K()).filter((we) => ie.value[we]) : [];
      if (M.value && !t.query.sensor && !t.query.tags && !V.length) return [];
      const he = ie.value[B] ? B : V[0] || Object.keys(ie.value)[0] || "vibration", te = String(t.query.tags || V.join(",") || he).split(",").filter((we) => ie.value[we]);
      return [...new Set([...te, he].filter((we) => ie.value[we]))];
    }
    const W = (B, V, he) => Ca.series(B, V, he, M.value ? n3(he) : void 0);
    let le = 0, pe = "";
    const me = () => `${Qn(String(t.query.equip_id || ""))}|${String(t.query.start || q().start)}|${String(t.query.end || q().end)}|${L().join(",")}`;
    async function ne() {
      var V, he, te;
      if (pe && me() === pe && r.loaded) {
        pe = "", P.value = !1;
        return;
      }
      P.value = !1, pe = "";
      const B = ++le;
      if (a.value = Qn(String(t.query.equip_id || "")), l.value = b.value = L(), o.value = l.value.includes(String(t.query.sensor)) ? String(t.query.sensor) : l.value[0] || "vibration", u.value = String(t.query.start || q().start), c.value = String(t.query.end || q().end), d.value = {}, p.value = "", g.value = { field: "", message: "" }, f.value = !1, y.value = !1, T.value = !1, !(!a.value || !r.loaded)) {
        f.value = !0;
        try {
          const we = await Promise.all(l.value.map(async (ut) => [ut, await W(a.value, ut, Ne.value)]));
          B === le && (d.value = Object.fromEntries(we), ((V = r.session) == null ? void 0 : V.context.equipmentId) === a.value && ((he = r.session) == null ? void 0 : he.context.sensor) === o.value && r.markStep("S3", { equipmentId: Xr(a.value), sensor: o.value, ...Ne.value, direction: (te = E.value) == null ? void 0 : te.analysis.direction }));
        } catch (we) {
          B === le && (p.value = we.message);
        } finally {
          B === le && (f.value = !1);
        }
      }
    }
    Ae(() => [t.query.equip_id, t.query.sensor, t.query.tags, t.query.start, t.query.end, r.loaded, r.dataSource], ne, { immediate: !0 }), Ae(() => t.query.sensor, (B) => {
      const V = String(B || "vibration");
      l.value.includes(V) && (o.value = V);
    });
    async function Ce(B) {
      const V = K(), he = Y(), te = b.value.includes(B) ? b.value.filter((en) => en !== B) : [...b.value, B];
      if (!V || !te.length) return;
      const we = te.includes(D.value) ? D.value : te[0], ut = a.value === V;
      P.value = !0, b.value = te, ut && (l.value = te, o.value = we);
      const At = ut && Pe.value ? md(Ie.value.alarmId, "trend", { sensor: we, ...he }) : xa(V, we, he);
      pe = `${V}|${he.start}|${he.end}|${te.join(",")}`, n.replace(`${At}&tags=${te.join(",")}`).finally(() => {
        P.value = !1;
      });
      const Dr = te.filter((en) => !d.value[en]);
      if (!Dr.length) return;
      const cr = le;
      try {
        const en = await Promise.all(Dr.map(async (kn) => [kn, await W(V, kn, he)]));
        cr === le && V === K() && (d.value = { ...d.value, ...Object.fromEntries(en) });
      } catch (en) {
        cr === le && (p.value = en.message);
      }
    }
    function be() {
      p.value = "";
      const B = (ut, At) => {
        g.value = { field: ut, message: At };
      };
      if (B("", ""), !a.value) return B("equipment", "설비를 선택해 주세요.");
      const V = new Date(u.value), he = new Date(c.value);
      if (!Number.isFinite(+V) || !Number.isFinite(+he) || V >= he) return B("start", "시작 시각은 종료 시각보다 빨라야 합니다.");
      if (he - V > 31 * 864e5) return B("start", "조회 기간은 최대 31일입니다.");
      if (!l.value.length)
        return n.push(`/trend?${new URLSearchParams({ equip_id: Xr(a.value), start: u.value, end: c.value })}`), !0;
      const te = l.value.includes(o.value) ? o.value : l.value[0], we = Pe.value ? md(Ie.value.alarmId, "trend", { sensor: te, ...Ne.value }) : xa(a.value, te, Ne.value);
      return n.push(`${we}&tags=${l.value.join(",")}`), !0;
    }
    function Re(B) {
      const V = B / 1440, he = ta(V) || Ir(V);
      return u.value = he.start, c.value = he.end, be();
    }
    const Se = [{ minutes: 1, label: "1분" }, { minutes: 3, label: "3분" }, { minutes: 5, label: "5분" }, { minutes: 10, label: "10분" }, { minutes: 30, label: "30분" }, { minutes: 60, label: "1시간" }, { minutes: 180, label: "3시간" }, { minutes: 360, label: "6시간" }, { minutes: 720, label: "12시간" }, { minutes: 1440, label: "24시간" }], Le = (B) => {
      const V = B / 1440, he = ta(V) || Ir(V), te = Y();
      return he.start === te.start && he.end === te.end;
    }, je = /* @__PURE__ */ F(!1), ze = (B) => `${B.slice(5, 7)}.${B.slice(8, 10)} ${B.slice(11, 16)}`;
    Ae(je, (B) => {
      if (B) return;
      const V = Y();
      u.value = V.start, c.value = V.end, g.value.field === "start" && (g.value = { field: "", message: "" });
    });
    function Je() {
      be() && (je.value = !1);
    }
    function ot(B) {
      Re(B) && (je.value = !1);
    }
    function yt(B) {
      var V, he;
      ((he = (V = B.target) == null ? void 0 : V.closest) != null && he.call(V, ".datetime-popup, [data-slot=select-content]") || document.querySelector(".datetime-popup")) && B.preventDefault();
    }
    function pt(B) {
      k.value = B, be();
    }
    const mt = x(() => r.equipment.find((B) => B.equipmentId === K())), on = x(() => mt.value ? Ym(mt.value, i) : { key: "LOADING", label: "알람 조회 중" }), it = x(() => ["ACTIVE", "NONE"].includes(on.value.key)), at = x(() => it.value ? ci(i.alarms, { plant: mt.value.plant, equip_id: mt.value.displayEquipmentId }) : []), Rt = x(() => at.value.map((B) => B.alarm_id).sort().join(",")), H = /* @__PURE__ */ F([]), Z = /* @__PURE__ */ F(!1), Ye = /* @__PURE__ */ F(!1);
    Ae([
      M,
      () => {
        var B;
        return (B = mt.value) == null ? void 0 : B.plant;
      },
      () => {
        var B;
        return (B = mt.value) == null ? void 0 : B.displayEquipmentId;
      },
      () => Y().start,
      () => Y().end,
      Rt
    ], async (B, V, he) => {
      const [te, we, ut, At, Dr] = B;
      if (B.slice(0, 5).some((dr, N) => dr !== V[N]) && (H.value = [], Ye.value = !1), Z.value = !1, !te || !we || !ut) return;
      const cr = new Date(At), en = new Date(Dr);
      if (!Number.isFinite(+cr) || !Number.isFinite(+en) || cr >= en) return;
      const kn = new AbortController();
      he(() => kn.abort());
      try {
        const dr = new URLSearchParams({
          plant: we,
          equip_id: ut,
          start_at: cr.toISOString(),
          end_at: en.toISOString()
        }), N = await qn.get(`/alarms/ae-tag-intervals?${dr}`, { signal: kn.signal });
        kn.signal.aborted || (H.value = N.items, Ye.value = !0);
      } catch (dr) {
        kn.signal.aborted || (Z.value = !0, console.warn("[trend] alarm interval lookup failed", { error_type: dr.name }));
      }
    }, { immediate: !0 });
    const lt = x(() => {
      const B = new Set(b.value), V = new Map(ae.value.filter((he) => B.has(he.id)).map((he) => [he.tagId, he.id]));
      return V3(
        H.value,
        V,
        it.value ? new Set(at.value.map((he) => he.alarm_id)) : null
      );
    }), ve = x(() => {
      const [B, ...V] = at.value;
      return B ? V.length ? { path: "/alarms/live", query: { plant: B.plant, equip_id: B.equip_id } } : { name: "live-alarm-detail", params: { plant: B.plant, alarmId: B.alarm_id } } : null;
    }), Ze = x(() => M.value ? it.value ? `진행 중 알람 ${at.value.length}건` : on.value.label : `알람 ${_.value.length}건`), wt = x(() => M.value ? "equipmentId" : "displayEquipmentId"), Qt = x(() => M.value ? Object.fromEntries(r.equipment.flatMap((B) => {
      const V = B.plant || B.zoneId;
      return i.status !== "ready" || !i.hasPlant(V) ? [] : [[B[wt.value], ci(i.alarms, { plant: V, equip_id: B.displayEquipmentId || B.equipmentId }).length]];
    })) : {}), ln = () => {
      M.value && i.start();
    };
    It(ln), Os(ln), Ae(M, ln), Ae(() => C(K()).join(","), () => {
      t.query.equip_id && !t.query.sensor && !t.query.tags && ne();
    }), xr(() => i.stop()), Jt(() => i.stop());
    const un = /* @__PURE__ */ F(null), Lt = /* @__PURE__ */ F(null), ur = /* @__PURE__ */ F(!1);
    let ee = null;
    return Ae(Lt, (B) => {
      ee == null || ee.disconnect(), !(!B || typeof ResizeObserver > "u") && (ee = new ResizeObserver(([V]) => {
        const { width: he } = V.contentRect;
        he && (ur.value = he < bR);
      }), ee.observe(B));
    }, { flush: "post" }), Jt(() => ee == null ? void 0 : ee.disconnect()), (B, V) => {
      var te;
      const he = Ja("RouterLink");
      return v(), S("div", {
        class: Ge(["page trend-analysis-page", { "trend-stacked": ur.value, "trend-one-screen": h(t).query.equip_id && _e.value && !f.value && !p.value }]),
        "data-chat-screen-summary": G.value
      }, [
        V[23] || (V[23] = m("h1", { class: "sr-title" }, "트렌드 분석", -1)),
        m("div", {
          class: Ge(["trend-layout", { "list-closed": !h(s).trendListOpen }])
        }, [
          oe(f3, {
            open: h(s).trendListOpen,
            "onUpdate:open": V[0] || (V[0] = (we) => h(s).trendListOpen = we),
            "model-value": k.value,
            equipment: h(r).equipment,
            "value-key": wt.value,
            "alarm-counts": Qt.value,
            "onUpdate:modelValue": pt
          }, null, 8, ["open", "model-value", "equipment", "value-key", "alarm-counts"]),
          m("div", {
            ref_key: "mainElement",
            ref: Lt,
            class: "trend-main"
          }, [
            h(t).query.equip_id ? (v(), S("section", j3, [
              m("header", z3, [
                m("div", K3, [
                  m("h2", null, $(ke.value), 1),
                  m("small", null, [
                    qe($(Me(K())), 1),
                    (te = mt.value) != null && te.plant ? (v(), S(ce, { key: 0 }, [
                      qe(" · " + $(mt.value.plant), 1)
                    ], 64)) : fe("", !0)
                  ])
                ]),
                m("div", W3, [
                  oe(h(a2), {
                    open: je.value,
                    "onUpdate:open": V[3] || (V[3] = (we) => je.value = we)
                  }, {
                    default: re(() => [
                      oe(h(g2), {
                        class: "trend-period-trigger",
                        "aria-label": `조회 기간 선택: ${Y().start.replace("T", " ")}부터 ${Y().end.replace("T", " ")}까지`
                      }, {
                        default: re(() => [
                          V[11] || (V[11] = m("strong", null, "기간 선택", -1)),
                          m("span", null, $(ze(Y().start)) + " ~ " + $(ze(Y().end)), 1),
                          V[12] || (V[12] = m("svg", {
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true"
                          }, [
                            m("path", { d: "m6 9 6 6 6-6" })
                          ], -1))
                        ]),
                        _: 1
                      }, 8, ["aria-label"]),
                      oe(h(h2), null, {
                        default: re(() => [
                          oe(h(p2), {
                            class: "trend-period-pop",
                            align: "start",
                            "side-offset": 4,
                            onInteractOutside: yt,
                            onEscapeKeyDown: yt
                          }, {
                            default: re(() => [
                              m("div", X3, [
                                V[13] || (V[13] = m("span", { class: "datetime-label" }, "최근 기간 선택", -1)),
                                m("div", Y3, [
                                  (v(), S(ce, null, De(Se, (we) => m("button", {
                                    key: we.minutes,
                                    type: "button",
                                    "aria-pressed": Le(we.minutes),
                                    onClick: (ut) => ot(we.minutes)
                                  }, $(we.label), 9, Z3)), 64))
                                ])
                              ]),
                              oe(Jd, {
                                modelValue: u.value,
                                "onUpdate:modelValue": V[1] || (V[1] = (we) => u.value = we),
                                label: "시작 시각",
                                error: g.value.field === "start" ? g.value.message : ""
                              }, null, 8, ["modelValue", "error"]),
                              oe(Jd, {
                                modelValue: c.value,
                                "onUpdate:modelValue": V[2] || (V[2] = (we) => c.value = we),
                                label: "종료 시각"
                              }, null, 8, ["modelValue"]),
                              m("button", {
                                type: "button",
                                class: "trend-period-apply",
                                onClick: Je
                              }, "조회")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["open"]),
                  m("div", {
                    ref_key: "tagSlot",
                    ref: un,
                    class: "trend-tag-slot"
                  }, null, 512)
                ])
              ]),
              g.value.field === "equipment" ? (v(), S("p", J3, $(g.value.message), 1)) : fe("", !0),
              f.value ? (v(), S("div", Q3, [...V[14] || (V[14] = [
                m("h2", null, "선택한 태그의 시계열 데이터를 불러오는 중…", -1)
              ])])) : p.value ? (v(), S("div", eR, [
                m("h2", null, $(p.value), 1),
                m("button", {
                  type: "button",
                  onClick: ne
                }, "다시 시도")
              ])) : M.value && !b.value.length ? (v(), S("div", tR, [
                m("div", nR, [
                  oe(Zd, {
                    "toolbar-target": un.value,
                    rows: [],
                    options: ae.value,
                    selected: [],
                    onToggle: Ce
                  }, null, 8, ["toolbar-target", "options"])
                ])
              ])) : !_e.value && w.value && h(r).loaded ? (v(), S("div", rR, [...V[15] || (V[15] = [
                m("h2", null, "선택 기간에 측정값이 없습니다.", -1),
                m("p", null, "기간을 넓히거나 다른 태그를 선택한 뒤 다시 조회하세요.", -1)
              ])])) : _e.value ? (v(), S(ce, { key: 6 }, [
                m("div", iR, [
                  Z.value ? (v(), S("p", aR, "알람 구간을 불러오지 못했습니다.")) : fe("", !0),
                  m("div", oR, [
                    oe(Zd, {
                      "toolbar-target": un.value,
                      rows: X.value,
                      options: ae.value,
                      selected: b.value,
                      "alarm-bands": lt.value,
                      "summary-id": de,
                      onToggle: Ce
                    }, {
                      overlay: re(() => [
                        m("dl", lR, [
                          m("div", null, [
                            m("dt", null, $(M.value ? "원본 표본" : "측정 기록"), 1),
                            m("dd", null, $((M.value ? X.value.reduce((we, ut) => we + ut.data.sourceRows, 0) : xe.value).toLocaleString()) + "개", 1)
                          ]),
                          m("div", null, [
                            m("dt", null, $(M.value ? "표시 집계 구간" : "기준 초과 샘플"), 1),
                            m("dd", null, $((M.value ? xe.value : ue.value).toLocaleString()) + "개", 1)
                          ]),
                          m("div", null, [
                            m("dt", null, $(M.value ? "측정값 결측" : "이상 구간"), 1),
                            m("dd", null, $(M.value ? X.value.reduce((we, ut) => we + ut.data.missingCount, 0) : se.value) + "개", 1)
                          ])
                        ])
                      ]),
                      _: 1
                    }, 8, ["toolbar-target", "rows", "options", "selected", "alarm-bands"])
                  ]),
                  m("div", uR, [
                    qf(m("section", {
                      id: "trend-summary-pop",
                      class: "trend-summary-pop",
                      role: "dialog",
                      "aria-label": "태그별 요약",
                      onKeydown: Jr(J, ["esc"])
                    }, [
                      m("header", null, [
                        m("div", null, [
                          V[17] || (V[17] = m("h3", null, "태그별 요약", -1)),
                          m("p", null, $(Y().start.replace("T", " ")) + " — " + $(Y().end.replace("T", " ")), 1)
                        ]),
                        m("button", {
                          type: "button",
                          class: "icon-button",
                          "aria-label": "표 닫기",
                          onClick: J
                        }, [
                          oe(_t, {
                            name: "close",
                            size: 16
                          })
                        ])
                      ]),
                      m("div", cR, [
                        m("table", { id: de }, [
                          V[18] || (V[18] = m("thead", null, [
                            m("tr", null, [
                              m("th", null, "태그"),
                              m("th", null, "최소"),
                              m("th", null, "최대"),
                              m("th", null, "최대 시각"),
                              m("th", null, "이상 구간")
                            ])
                          ], -1)),
                          m("tbody", null, [
                            (v(!0), S(ce, null, De(Be.value, (we) => (v(), S("tr", {
                              key: we.sensorId
                            }, [
                              m("td", null, $(ie.value[we.sensorId] || we.sensorId), 1),
                              m("td", null, $(we.min), 1),
                              m("td", null, $(we.max), 1),
                              m("td", null, $(we.maxAt), 1),
                              m("td", null, $(we.zones), 1)
                            ]))), 128))
                          ])
                        ])
                      ])
                    ], 544), [
                      [yg, T.value]
                    ]),
                    m("div", dR, [
                      m("button", {
                        ref_key: "summaryTrigger",
                        ref: U,
                        type: "button",
                        class: "action-secondary trend-table-open",
                        "aria-controls": "trend-summary-pop",
                        "aria-expanded": T.value,
                        onClick: O,
                        onKeydown: V[4] || (V[4] = Jr((we) => T.value = !1, ["esc"]))
                      }, "표로 보기", 40, fR),
                      M.value ? fe("", !0) : (v(), S("div", pR, [...V[19] || (V[19] = [
                        m("span", null, [
                          m("i", { class: "legend-zone" }),
                          qe("이상 구간")
                        ], -1),
                        m("span", null, [
                          m("i", { class: "legend-threshold" }),
                          qe("상한 100%")
                        ], -1)
                      ])])),
                      m("button", {
                        ref_key: "detailTrigger",
                        ref: I,
                        class: "action-secondary",
                        onClick: V[5] || (V[5] = (we) => y.value = !0)
                      }, $(Ze.value) + " · 해석 보기", 513)
                    ])
                  ])
                ]),
                (v(), ye(Si, { to: "body" }, [
                  y.value ? (v(), S("div", {
                    key: 0,
                    class: "trend-detail-backdrop",
                    onClick: V[9] || (V[9] = dn((we) => y.value = !1, ["self"]))
                  }, [
                    m("section", {
                      class: "trend-detail-dialog",
                      role: "dialog",
                      "aria-modal": "true",
                      "aria-label": "트렌드 알람과 해석 상세",
                      onKeydown: V[8] || (V[8] = Jr((we) => y.value = !1, ["esc"]))
                    }, [
                      m("header", null, [
                        m("div", null, [
                          m("h2", null, $(ke.value) + " · 분석 상세", 1),
                          m("p", null, $(Y().start.replace("T", " ")) + " — " + $(Y().end.replace("T", " ")), 1)
                        ]),
                        M.value && at.value.length ? (v(), ye(he, {
                          key: 0,
                          class: "detail-shortcut trend-detail-link",
                          to: ve.value,
                          onClick: V[6] || (V[6] = (we) => y.value = !1)
                        }, {
                          default: re(() => [...V[20] || (V[20] = [
                            qe("상세·대응", -1),
                            m("span", { "aria-hidden": "true" }, "↗", -1)
                          ])]),
                          _: 1
                        }, 8, ["to"])) : fe("", !0),
                        m("button", {
                          ref_key: "detailClose",
                          ref: R,
                          class: "icon-button",
                          "aria-label": "상세 닫기",
                          onClick: V[7] || (V[7] = (we) => y.value = !1)
                        }, [
                          oe(_t, { name: "close" })
                        ], 512)
                      ]),
                      m("div", mR, [
                        m("section", null, [
                          m("h3", null, [
                            oe(_t, {
                              name: "trend",
                              size: 19,
                              "aria-hidden": "true"
                            }),
                            V[21] || (V[21] = qe("태그별 추이 해석", -1))
                          ]),
                          M.value ? (v(), ye(L3, {
                            key: 0,
                            "equipment-key": K(),
                            start: Y().start,
                            end: Y().end,
                            rows: X.value,
                            labels: ie.value,
                            bands: lt.value,
                            "band-state": Z.value ? "error" : Ye.value ? "ready" : "loading"
                          }, null, 8, ["equipment-key", "start", "end", "rows", "labels", "bands", "band-state"])) : (v(!0), S(ce, { key: 1 }, De(X.value, (we) => (v(), S("article", {
                            key: we.sensorId
                          }, [
                            m("strong", null, $(ie.value[we.sensorId]) + " · " + $(we.data.tagId), 1),
                            m("p", null, $(we.data.analysis.text), 1)
                          ]))), 128))
                        ]),
                        M.value ? fe("", !0) : (v(), S("section", hR, [
                          m("h3", null, "선택 기간 알람 · " + $(_.value.length) + "건", 1),
                          _.value.length ? (v(), S("div", vR, [
                            (v(!0), S(ce, null, De(_.value, (we) => (v(), S("article", {
                              key: we.alarmId,
                              class: "trend-event"
                            }, [
                              m("span", gR, $(we.occurredAt), 1),
                              m("span", {
                                class: Ge(["level-badge", we.severity])
                              }, $({ CRITICAL: "High", WARNING: "Medium", INFO: "Low" }[we.severity]), 3),
                              m("strong", null, $(h(ui)[we.sensorId]) + " · " + $(we.type), 1),
                              m("small", null, $(we.reason), 1),
                              oe(he, {
                                to: `/equip?equip_id=${encodeURIComponent(h(Xr)(a.value))}&sensor=${we.sensorId}&alarm_id=${we.alarmId}`
                              }, {
                                default: re(() => [...V[22] || (V[22] = [
                                  qe("알람 대응 →", -1)
                                ])]),
                                _: 1
                              }, 8, ["to"])
                            ]))), 128))
                          ])) : (v(), S("p", yR, "선택 기간에 연결된 알람이 없습니다."))
                        ]))
                      ])
                    ], 32)
                  ])) : fe("", !0)
                ]))
              ], 64)) : (v(), S("div", sR, [...V[16] || (V[16] = [
                m("h2", null, "조회 조건을 확인해 주세요", -1),
                m("p", null, "설비·태그·기간을 선택한 뒤 조회하면 차트가 표시됩니다.", -1)
              ])]))
            ])) : (v(), S("div", G3, [
              m("span", H3, [
                oe(_t, {
                  name: "trend",
                  size: 18
                })
              ]),
              V[10] || (V[10] = m("p", null, "목록에서 설비를 선택하세요.", -1))
            ]))
          ], 512)
        ], 2)
      ], 10, U3);
    };
  }
}, IR = /* @__PURE__ */ Ft(_R, [["__scopeId", "data-v-b7cfca25"]]), wR = { equip_id: "VRDS_C-4101", sensor: "PI-S-C4101", tags: "PI-S-C4101,PI-D-C4101,TI-S-C4101,PI-LO-C4101,FI-C4101" }, Gl = { render: () => null }, $u = t1({
  history: Dy(),
  routes: [
    { path: "/", redirect: "/dashboard" },
    { path: "/dashboard", component: Px },
    { path: "/alarms", alias: "/alarms/live", component: DC },
    // 제품 안의 링크는 /alarms/live 로 온다
    { path: "/equip", component: Yk },
    { path: "/trend", component: IR },
    { path: "/alarms/live/:plant/:alarmId", name: "live-alarm-detail", component: Gl },
    { path: "/:rest(.*)*", component: Gl }
  ]
});
$u.beforeEach((e, t) => {
  if (e.matched.some((n) => {
    var r;
    return ((r = n.components) == null ? void 0 : r.default) === Gl;
  })) return t.matched.length ? !1 : "/dashboard";
  if (e.path === "/trend" && !e.query.equip_id) return { path: "/trend", query: wR, replace: !0 };
});
$u.afterEach((e) => {
  nn.full = e.path !== "/dashboard";
});
a1();
const SR = { render: () => cn("div", { class: "workspace-shell ops-shell" }, cn("div", { class: "workspace-body" }, cn("div", { class: "workspace-main" }, cn(Dp)))) };
Ri().refresh().then(() => Ug(SR).use(jg()).use($u).mount("#app"));
