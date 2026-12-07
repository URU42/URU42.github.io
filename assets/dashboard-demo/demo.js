var bl = (e) => {
  throw TypeError(e);
};
var hf = (e, t, n) => t.has(e) || bl("Cannot " + n);
var Tr = (e, t, n) => (hf(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Pl = (e, t, n) => t.has(e) ? bl("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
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
  const n = [...t].map((s) => ({ key: s, side: "", utility: !0 })), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (let s = 0; s < n.length; s++) {
    const { key: l, side: a, utility: u } = n[s], c = JSON.stringify([l, a, u]);
    r.has(c) || (r.add(c), e.edges.forEach(([d, f, p, h], g) => {
      if (d !== l || l === "HX" && a && p !== a) return;
      const v = h === "process";
      !v && !u || (o.add(g), i.add(f), n.push({ key: f, side: f === "HX" ? p : "", utility: !v }));
    }));
  }
  return { affectedNodes: i, affectedEdges: o };
};
/**
* @vue/shared v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Ms(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Ue = {}, Vn = [], Wt = () => {
}, mu = () => !1, ji = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), zi = (e) => e.startsWith("onUpdate:"), it = Object.assign, Os = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, gf = Object.prototype.hasOwnProperty, Me = (e, t) => gf.call(e, t), ve = Array.isArray, An = (e) => ei(e) === "[object Map]", Ci = (e) => ei(e) === "[object Set]", Il = (e) => ei(e) === "[object Date]", Ie = (e) => typeof e == "function", Le = (e) => typeof e == "string", At = (e) => typeof e == "symbol", Be = (e) => e !== null && typeof e == "object", hu = (e) => (Be(e) || Ie(e)) && Ie(e.then) && Ie(e.catch), gu = Object.prototype.toString, ei = (e) => gu.call(e), yf = (e) => ei(e).slice(8, -1), yu = (e) => ei(e) === "[object Object]", Wi = (e) => Le(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, $r = /* @__PURE__ */ Ms(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Xi = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, vf = /-\w/g, rt = Xi(
  (e) => e.replace(vf, (t) => t.slice(1).toUpperCase())
), bf = /\B([A-Z])/g, Mn = Xi(
  (e) => e.replace(bf, "-$1").toLowerCase()
), Ki = Xi((e) => e.charAt(0).toUpperCase() + e.slice(1)), Ur = Xi(
  (e) => e ? `on${Ki(e)}` : ""
), Bt = (e, t) => !Object.is(e, t), Co = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, vu = (e, t, n, r = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: r,
    value: n
  });
}, Pf = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let _l;
const Yi = () => _l || (_l = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function kt(e) {
  if (ve(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const r = e[n], i = Le(r) ? wf(r) : kt(r);
      if (i)
        for (const o in i)
          t[o] = i[o];
    }
    return t;
  } else if (Le(e) || Be(e))
    return e;
}
const If = /;(?![^(]*\))/g, _f = /:([^]+)/, Sf = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function wf(e) {
  const t = {};
  return e.replace(Sf, (n) => n.startsWith("/*") ? "" : n).split(If).forEach((n) => {
    if (n) {
      const r = n.split(_f);
      r.length > 1 && (t[r[0].trim()] = r[1].trim());
    }
  }), t;
}
function je(e) {
  let t = "";
  if (Le(e))
    t = e;
  else if (ve(e))
    for (let n = 0; n < e.length; n++) {
      const r = je(e[n]);
      r && (t += r + " ");
    }
  else if (Be(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function Bs(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !Le(t) && (e.class = je(t)), n && (e.style = kt(n)), e;
}
const xf = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Cf = /* @__PURE__ */ Ms(xf);
function bu(e) {
  return !!e || e === "";
}
function Af(e, t, n) {
  if (e.length !== t.length) return !1;
  let r = !0;
  for (let i = 0; r && i < e.length; i++)
    r = Zi(e[i], t[i], n);
  return r;
}
function Sl(e, t, n) {
  if (e.size !== t.size) return !1;
  const r = Array.from(t), i = new Uint8Array(r.length);
  for (const o of e) {
    let s = -1;
    for (let l = 0; l < r.length; l++)
      if (!i[l] && Zi(o, r[l], n)) {
        s = l;
        break;
      }
    if (s < 0) return !1;
    i[s] = 1;
  }
  return !0;
}
function Rf(e, t, n) {
  let r = An(e), i = An(t);
  if (r || i || (r = Ci(e), i = Ci(t), r || i))
    return r && i ? Sl(e, t, n) : !1;
  const o = Object.keys(e).length, s = Object.keys(t).length;
  if (o !== s)
    return !1;
  for (const l in e) {
    const a = e.hasOwnProperty(l), u = t.hasOwnProperty(l);
    if (a && !u || !a && u || !Zi(e[l], t[l], n))
      return !1;
  }
  return String(e) === String(t);
}
function wl(e, t, n, r) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [i, o] = n;
  if (i.has(e) || o.has(t))
    return i.get(e) === t && o.get(t) === e;
  i.set(e, t), o.set(t, e);
  const s = r(e, t, n);
  return i.delete(e), o.delete(t), s;
}
function Zi(e, t, n) {
  if (e === t) return !0;
  let r = Il(e), i = Il(t);
  return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = At(e), i = At(t), r || i ? e === t : (r = ve(e), i = ve(t), r || i ? r && i ? wl(e, t, n, Af) : !1 : (r = Be(e), i = Be(t), r || i ? !r || !i ? !1 : wl(e, t, n, Rf) : String(e) === String(t))));
}
const Pu = (e) => !!(e && e.__v_isRef === !0), he = (e) => Le(e) ? e : e == null ? "" : ve(e) || Be(e) && (e.toString === gu || !Ie(e.toString)) ? Pu(e) ? he(e.value) : JSON.stringify(e, Iu, 2) : String(e), Iu = (e, t) => Pu(t) ? Iu(e, t.value) : An(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [r, i], o) => (n[Ao(r, o) + " =>"] = i, n),
    {}
  )
} : Ci(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ao(n))
} : At(t) ? Ao(t) : Be(t) && !ve(t) && !yu(t) ? String(t) : t, Ao = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    At(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ze;
class _u {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Ze && (Ze.active ? (this.parent = Ze, this.index = (Ze.scopes || (Ze.scopes = [])).push(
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
        const i = this.scopes.slice();
        for (t = 0, n = i.length; t < n; t++)
          i[t].resume();
      }
      const r = this.effects.slice();
      for (t = 0, n = r.length; t < n; t++)
        r[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Ze;
      try {
        return Ze = this, t();
      } finally {
        Ze = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ze, Ze = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Ze === this)
        Ze = this.prevScope;
      else {
        let t = Ze;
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
        const i = this.scopes.slice();
        for (n = 0, r = i.length; n < r; n++)
          i[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Fs(e) {
  return new _u(e);
}
function Ns() {
  return Ze;
}
function Su(e, t = !1) {
  Ze && Ze.cleanups.push(e);
}
let $e;
const Ro = /* @__PURE__ */ new WeakSet();
class wu {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ze && (Ze.active ? Ze.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Ro.has(this) && (Ro.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Cu(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, xl(this), Au(this);
    const t = $e, n = Nt;
    $e = this, Nt = !0;
    try {
      return this.fn();
    } finally {
      Ru(this), $e = t, Nt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Gs(t);
      this.deps = this.depsTail = void 0, xl(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Ro.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    rs(this) && this.run();
  }
  get dirty() {
    return rs(this);
  }
}
let xu = 0, Gr, Lr;
function Cu(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Lr, Lr = e;
    return;
  }
  e.next = Gr, Gr = e;
}
function $s() {
  xu++;
}
function Us() {
  if (--xu > 0)
    return;
  if (Lr) {
    let t = Lr;
    for (Lr = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Gr; ) {
    let t = Gr;
    for (Gr = void 0; t; ) {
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
function Au(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ru(e) {
  let t, n = e.depsTail, r = n;
  for (; r; ) {
    const i = r.prevDep;
    r.version === -1 ? (r === n && (n = i), Gs(r), Tf(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = i;
  }
  e.deps = t, e.depsTail = n;
}
function rs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Tu(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Tu(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === jr) || (e.globalVersion = jr, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !rs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = $e, r = Nt;
  $e = e, Nt = !0;
  try {
    Au(e);
    const i = e.fn(e._value);
    (t.version === 0 || Bt(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    $e = n, Nt = r, Ru(e), e.flags &= -3;
  }
}
function Gs(e, t = !1) {
  const { dep: n, prevSub: r, nextSub: i } = e;
  if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
    n.computed.flags &= -5;
    for (let o = n.computed.deps; o; o = o.nextDep)
      Gs(o, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Tf(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Nt = !0;
const ku = [];
function Xt() {
  ku.push(Nt), Nt = !1;
}
function Kt() {
  const e = ku.pop();
  Nt = e === void 0 ? !0 : e;
}
function xl(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = $e;
    $e = void 0;
    try {
      t();
    } finally {
      $e = n;
    }
  }
}
let jr = 0;
class kf {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Ji {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!$e || !Nt || $e === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== $e)
      n = this.activeLink = new kf($e, this), $e.deps ? (n.prevDep = $e.depsTail, $e.depsTail.nextDep = n, $e.depsTail = n) : $e.deps = $e.depsTail = n, Eu(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = $e.depsTail, n.nextDep = void 0, $e.depsTail.nextDep = n, $e.depsTail = n, $e.deps === n && ($e.deps = r);
    }
    return n;
  }
  trigger(t) {
    this.version++, jr++, this.notify(t);
  }
  notify(t) {
    $s();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Us();
    }
  }
}
function Eu(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let r = t.deps; r; r = r.nextDep)
        Eu(r);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ai = /* @__PURE__ */ new WeakMap(), jn = /* @__PURE__ */ Symbol(
  ""
), is = /* @__PURE__ */ Symbol(
  ""
), zr = /* @__PURE__ */ Symbol(
  ""
);
function lt(e, t, n) {
  if (Nt && $e) {
    let r = Ai.get(e);
    r || Ai.set(e, r = /* @__PURE__ */ new Map());
    let i = r.get(n);
    i || (r.set(n, i = new Ji()), i.map = r, i.key = n), i.track();
  }
}
function cn(e, t, n, r, i, o) {
  const s = Ai.get(e);
  if (!s) {
    jr++;
    return;
  }
  const l = (a) => {
    a && a.trigger();
  };
  if ($s(), t === "clear")
    s.forEach(l);
  else {
    const a = ve(e), u = a && Wi(n);
    if (a && n === "length") {
      const c = Number(r);
      s.forEach((d, f) => {
        (f === "length" || f === zr || !At(f) && f >= c) && l(d);
      });
    } else
      switch ((n !== void 0 || s.has(void 0)) && l(s.get(n)), u && l(s.get(zr)), t) {
        case "add":
          a ? u && l(s.get("length")) : (l(s.get(jn)), An(e) && l(s.get(is)));
          break;
        case "delete":
          a || (l(s.get(jn)), An(e) && l(s.get(is)));
          break;
        case "set":
          An(e) && l(s.get(jn));
          break;
      }
  }
  Us();
}
function Ef(e, t) {
  const n = Ai.get(e);
  return n && n.get(t);
}
function or(e) {
  const t = /* @__PURE__ */ De(e);
  return t === e || (lt(t, "iterate", zr), /* @__PURE__ */ xt(e)) ? t : /* @__PURE__ */ Yt(e) ? /* @__PURE__ */ Rn(e) ? t.map((n) => kn(Dt(n))) : t.map(kn) : t.map(Dt);
}
function Qi(e) {
  return lt(e = /* @__PURE__ */ De(e), "iterate", zr), e;
}
function Vt(e, t) {
  return /* @__PURE__ */ Yt(e) ? kn(/* @__PURE__ */ Rn(e) ? Dt(t) : t) : Dt(t);
}
const Df = {
  __proto__: null,
  [Symbol.iterator]() {
    return To(this, Symbol.iterator, (e) => Vt(this, e));
  },
  concat(...e) {
    return or(this).concat(
      ...e.map((t) => ve(t) ? or(t) : t)
    );
  },
  entries() {
    return To(this, "entries", (e) => (e[1] = Vt(this, e[1]), e));
  },
  every(e, t) {
    return rn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return rn(
      this,
      "filter",
      e,
      t,
      (n) => n.map((r) => Vt(this, r)),
      arguments
    );
  },
  find(e, t) {
    return rn(
      this,
      "find",
      e,
      t,
      (n) => Vt(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return rn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return rn(
      this,
      "findLast",
      e,
      t,
      (n) => Vt(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return rn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return rn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return ko(this, "includes", e);
  },
  indexOf(...e) {
    return ko(this, "indexOf", e);
  },
  join(e) {
    return or(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ko(this, "lastIndexOf", e);
  },
  map(e, t) {
    return rn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return kr(this, "pop");
  },
  push(...e) {
    return kr(this, "push", e);
  },
  reduce(e, ...t) {
    return Al(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Al(this, "reduceRight", e, t);
  },
  shift() {
    return kr(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return rn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return kr(this, "splice", e);
  },
  toReversed() {
    return or(this).toReversed();
  },
  toSorted(e) {
    return or(this).toSorted(e);
  },
  toSpliced(...e) {
    return or(this).toSpliced(...e);
  },
  unshift(...e) {
    return kr(this, "unshift", e);
  },
  values() {
    return To(this, "values", (e) => Vt(this, e));
  }
};
function To(e, t, n) {
  const r = Qi(e), i = r[t], o = i.call(r);
  if (r !== e && !/* @__PURE__ */ xt(e)) {
    if (o[Symbol.toStringTag] === "Array Iterator") {
      const s = Object.create(Object.getPrototypeOf(o));
      return s.next = () => Cl(o.next(), n), i !== Du[t] && Object.defineProperties(s, {
        return: {
          get() {
            const l = o.return;
            return typeof l == "function" ? l.bind(o) : l;
          }
        },
        throw: {
          get() {
            const l = o.throw;
            return typeof l == "function" ? l.bind(o) : l;
          }
        }
      }), s;
    }
    o._next = o.next, o.next = () => Cl(o._next(), n);
  }
  return o;
}
function Cl(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Du = Array.prototype;
function rn(e, t, n, r, i, o) {
  const s = Qi(e), l = s !== e && !/* @__PURE__ */ xt(e), a = s[t];
  if (a !== Du[t]) {
    const d = a.apply(e, o);
    return l ? Dt(d) : d;
  }
  let u = n;
  s !== e && (l ? u = function(d, f) {
    return n.call(this, Vt(e, d), f, e);
  } : n.length > 2 && (u = function(d, f) {
    return n.call(this, d, f, e);
  }));
  const c = a.call(s, u, r);
  return l && i ? i(c) : c;
}
function Al(e, t, n, r) {
  const i = Qi(e), o = i !== e && !/* @__PURE__ */ xt(e);
  let s = n, l = !1;
  i !== e && (o ? (l = r.length === 0, s = function(u, c, d) {
    return l && (l = !1, u = Vt(e, u)), n.call(this, u, Vt(e, c), d, e);
  }) : n.length > 3 && (s = function(u, c, d) {
    return n.call(this, u, c, d, e);
  }));
  const a = i[t](s, ...r);
  return l ? Vt(e, a) : a;
}
function ko(e, t, n) {
  const r = /* @__PURE__ */ De(e);
  lt(r, "iterate", zr);
  const i = r[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ no(n[0]) ? (n[0] = /* @__PURE__ */ De(n[0]), r[t](...n)) : i;
}
function kr(e, t, n = []) {
  Xt(), $s();
  const r = (/* @__PURE__ */ De(e))[t].apply(e, n);
  return Us(), Kt(), r;
}
const Mf = /* @__PURE__ */ Ms("__proto__,__v_isRef,__isVue"), Mu = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(At)
);
function Of(e) {
  At(e) || (e = String(e));
  const t = /* @__PURE__ */ De(this);
  return lt(t, "has", e), t.hasOwnProperty(e);
}
class Ou {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, r) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, o = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return o;
    if (n === "__v_raw")
      return r === (i ? o ? Gu : Uu : o ? $u : Nu).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(r) ? t : void 0;
    const s = ve(t);
    if (!i) {
      let a;
      if (s && (a = Df[n]))
        return a;
      if (n === "hasOwnProperty")
        return Of;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ ze(t) ? t : r
    );
    if ((At(n) ? Mu.has(n) : Mf(n)) || (i || lt(t, "get", n), o))
      return l;
    if (/* @__PURE__ */ ze(l)) {
      const a = s && Wi(n) ? l : l.value;
      return i && Be(a) ? /* @__PURE__ */ ss(a) : a;
    }
    return Be(l) ? i ? /* @__PURE__ */ ss(l) : /* @__PURE__ */ Et(l) : l;
  }
}
class Bu extends Ou {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, r, i) {
    let o = t[n];
    const s = ve(t) && Wi(n);
    if (!this._isShallow) {
      const u = /* @__PURE__ */ Yt(o);
      if (!/* @__PURE__ */ xt(r) && !/* @__PURE__ */ Yt(r) && (o = /* @__PURE__ */ De(o), r = /* @__PURE__ */ De(r)), !s && /* @__PURE__ */ ze(o) && !/* @__PURE__ */ ze(r))
        return u || (o.value = r), !0;
    }
    const l = s ? Number(n) < t.length : Me(t, n), a = Reflect.set(
      t,
      n,
      r,
      /* @__PURE__ */ ze(t) ? t : i
    );
    return t === /* @__PURE__ */ De(i) && a && (l ? Bt(r, o) && cn(t, "set", n, r) : cn(t, "add", n, r)), a;
  }
  deleteProperty(t, n) {
    const r = Me(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && r && cn(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const r = Reflect.has(t, n);
    return (!At(n) || !Mu.has(n)) && lt(t, "has", n), r;
  }
  ownKeys(t) {
    return lt(
      t,
      "iterate",
      ve(t) ? "length" : jn
    ), Reflect.ownKeys(t);
  }
}
class Fu extends Ou {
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
const Bf = /* @__PURE__ */ new Bu(), Ff = /* @__PURE__ */ new Fu(), Nf = /* @__PURE__ */ new Bu(!0), $f = /* @__PURE__ */ new Fu(!0), os = (e) => e, si = (e) => Reflect.getPrototypeOf(e);
function Uf(e, t, n) {
  return function(...r) {
    const i = this.__v_raw, o = /* @__PURE__ */ De(i), s = An(o), l = e === "entries" || e === Symbol.iterator && s, a = e === "keys" && s, u = i[e](...r), c = n ? os : t ? kn : Dt;
    return !t && lt(
      o,
      "iterate",
      a ? is : jn
    ), it(
      // inheriting all iterator properties
      Object.create(u),
      {
        // iterator protocol
        next() {
          const { value: d, done: f } = u.next();
          return f ? { value: d, done: f } : {
            value: l ? [c(d[0]), c(d[1])] : c(d),
            done: f
          };
        }
      }
    );
  };
}
function li(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Gf(e, t) {
  const n = {
    get(i) {
      const o = this.__v_raw, s = /* @__PURE__ */ De(o), l = /* @__PURE__ */ De(i);
      e || (Bt(i, l) && lt(s, "get", i), lt(s, "get", l));
      const { has: a } = si(s), u = t ? os : e ? kn : Dt;
      if (a.call(s, i))
        return u(o.get(i));
      if (a.call(s, l))
        return u(o.get(l));
      o !== s && o.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && lt(/* @__PURE__ */ De(i), "iterate", jn), i.size;
    },
    has(i) {
      const o = this.__v_raw, s = /* @__PURE__ */ De(o), l = /* @__PURE__ */ De(i);
      return e || (Bt(i, l) && lt(s, "has", i), lt(s, "has", l)), i === l ? o.has(i) : o.has(i) || o.has(l);
    },
    forEach(i, o) {
      const s = this, l = s.__v_raw, a = /* @__PURE__ */ De(l), u = t ? os : e ? kn : Dt;
      return !e && lt(a, "iterate", jn), l.forEach((c, d) => i.call(o, u(c), u(d), s));
    }
  };
  return it(
    n,
    e ? {
      add: li("add"),
      set: li("set"),
      delete: li("delete"),
      clear: li("clear")
    } : {
      add(i) {
        const o = /* @__PURE__ */ De(this), s = si(o), l = /* @__PURE__ */ De(i), a = !t && !/* @__PURE__ */ xt(i) && !/* @__PURE__ */ Yt(i) ? l : i;
        return s.has.call(o, a) || Bt(i, a) && s.has.call(o, i) || Bt(l, a) && s.has.call(o, l) || (o.add(a), cn(o, "add", a, a)), this;
      },
      set(i, o) {
        !t && !/* @__PURE__ */ xt(o) && !/* @__PURE__ */ Yt(o) && (o = /* @__PURE__ */ De(o));
        const s = /* @__PURE__ */ De(this), { has: l, get: a } = si(s);
        let u = l.call(s, i);
        u || (i = /* @__PURE__ */ De(i), u = l.call(s, i));
        const c = a.call(s, i);
        return s.set(i, o), u ? Bt(o, c) && cn(s, "set", i, o) : cn(s, "add", i, o), this;
      },
      delete(i) {
        const o = /* @__PURE__ */ De(this), { has: s, get: l } = si(o);
        let a = s.call(o, i);
        a || (i = /* @__PURE__ */ De(i), a = s.call(o, i)), l && l.call(o, i);
        const u = o.delete(i);
        return a && cn(o, "delete", i, void 0), u;
      },
      clear() {
        const i = /* @__PURE__ */ De(this), o = i.size !== 0, s = i.clear();
        return o && cn(
          i,
          "clear",
          void 0,
          void 0
        ), s;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    n[i] = Uf(i, e, t);
  }), n;
}
function eo(e, t) {
  const n = Gf(e, t);
  return (r, i, o) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(
    Me(n, i) && i in r ? n : r,
    i,
    o
  );
}
const Lf = {
  get: /* @__PURE__ */ eo(!1, !1)
}, Hf = {
  get: /* @__PURE__ */ eo(!1, !0)
}, Vf = {
  get: /* @__PURE__ */ eo(!0, !1)
}, qf = {
  get: /* @__PURE__ */ eo(!0, !0)
}, Nu = /* @__PURE__ */ new WeakMap(), $u = /* @__PURE__ */ new WeakMap(), Uu = /* @__PURE__ */ new WeakMap(), Gu = /* @__PURE__ */ new WeakMap();
function jf(e) {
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
function Et(e) {
  return /* @__PURE__ */ Yt(e) ? e : to(
    e,
    !1,
    Bf,
    Lf,
    Nu
  );
}
// @__NO_SIDE_EFFECTS__
function Lu(e) {
  return to(
    e,
    !1,
    Nf,
    Hf,
    $u
  );
}
// @__NO_SIDE_EFFECTS__
function ss(e) {
  return to(
    e,
    !0,
    Ff,
    Vf,
    Uu
  );
}
// @__NO_SIDE_EFFECTS__
function Gn(e) {
  return to(
    e,
    !0,
    $f,
    qf,
    Gu
  );
}
function to(e, t, n, r, i) {
  if (!Be(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const o = i.get(e);
  if (o)
    return o;
  const s = jf(yf(e));
  if (s === 0)
    return e;
  const l = new Proxy(
    e,
    s === 2 ? r : n
  );
  return i.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function Rn(e) {
  return /* @__PURE__ */ Yt(e) ? /* @__PURE__ */ Rn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Yt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function xt(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function no(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function De(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ De(t) : e;
}
function Ls(e) {
  return !Me(e, "__v_skip") && Object.isExtensible(e) && vu(e, "__v_skip", !0), e;
}
const Dt = (e) => Be(e) ? /* @__PURE__ */ Et(e) : e, kn = (e) => Be(e) ? /* @__PURE__ */ ss(e) : e;
// @__NO_SIDE_EFFECTS__
function ze(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ee(e) {
  return Hu(e, !1);
}
// @__NO_SIDE_EFFECTS__
function ro(e) {
  return Hu(e, !0);
}
function Hu(e, t) {
  return /* @__PURE__ */ ze(e) ? e : new zf(e, t);
}
class zf {
  constructor(t, n) {
    this.dep = new Ji(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ De(t), this._value = n ? t : Dt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, r = this.__v_isShallow || /* @__PURE__ */ xt(t) || /* @__PURE__ */ Yt(t);
    t = r ? t : /* @__PURE__ */ De(t), Bt(t, n) && (this._rawValue = t, this._value = r ? t : Dt(t), this.dep.trigger());
  }
}
function Wf(e) {
  e.dep && e.dep.trigger();
}
function I(e) {
  return /* @__PURE__ */ ze(e) ? e.value : e;
}
function He(e) {
  return Ie(e) ? e() : I(e);
}
const Xf = {
  get: (e, t, n) => t === "__v_raw" ? e : I(Reflect.get(e, t, n)),
  set: (e, t, n, r) => {
    const i = e[t];
    return /* @__PURE__ */ ze(i) && !/* @__PURE__ */ ze(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
  }
};
function Vu(e) {
  return /* @__PURE__ */ Rn(e) ? e : new Proxy(e, Xf);
}
class Kf {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Ji(), { get: r, set: i } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = r, this._set = i;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Yf(e) {
  return new Kf(e);
}
// @__NO_SIDE_EFFECTS__
function Wn(e) {
  const t = ve(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = qu(e, n);
  return t;
}
class Zf {
  constructor(t, n, r) {
    this._object = t, this._defaultValue = r, this.__v_isRef = !0, this._value = void 0, this._key = At(n) ? n : String(n), this._raw = /* @__PURE__ */ De(t);
    let i = !0, o = t;
    if (!ve(t) || At(this._key) || !Wi(this._key))
      do
        i = !/* @__PURE__ */ no(o) || /* @__PURE__ */ xt(o);
      while (i && (o = o.__v_raw));
    this._shallow = i;
  }
  get value() {
    let t = this._object[this._key];
    return this._shallow && (t = I(t)), this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    if (this._shallow && /* @__PURE__ */ ze(this._raw[this._key])) {
      const n = this._object[this._key];
      if (/* @__PURE__ */ ze(n)) {
        n.value = t;
        return;
      }
    }
    this._object[this._key] = t;
  }
  get dep() {
    return Ef(this._raw, this._key);
  }
}
class Jf {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
// @__NO_SIDE_EFFECTS__
function Qf(e, t, n) {
  return /* @__PURE__ */ ze(e) ? e : Ie(e) ? new Jf(e) : Be(e) && arguments.length > 1 ? qu(e, t, n) : /* @__PURE__ */ ee(e);
}
function qu(e, t, n) {
  return new Zf(e, t, n);
}
class ep {
  constructor(t, n, r) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Ji(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = jr - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    $e !== this)
      return Cu(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Tu(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function tp(e, t, n = !1) {
  let r, i;
  return Ie(e) ? r = e : (r = e.get, i = e.set), new ep(r, i, n);
}
const ai = {}, Ri = /* @__PURE__ */ new WeakMap();
let Ln;
function np(e, t = !1, n = Ln) {
  if (n) {
    let r = Ri.get(n);
    r || Ri.set(n, r = []), r.push(e);
  }
}
function rp(e, t, n = Ue) {
  const { immediate: r, deep: i, once: o, scheduler: s, augmentJob: l, call: a } = n, u = (_) => i ? _ : /* @__PURE__ */ xt(_) || i === !1 || i === 0 ? Cn(_, 1) : Cn(_);
  let c, d, f, p, h = !1, g = !1;
  if (/* @__PURE__ */ ze(e) ? (d = () => e.value, h = /* @__PURE__ */ xt(e)) : /* @__PURE__ */ Rn(e) ? (d = () => u(e), h = !0) : ve(e) ? (g = !0, h = e.some((_) => /* @__PURE__ */ Rn(_) || /* @__PURE__ */ xt(_)), d = () => e.map((_) => {
    if (/* @__PURE__ */ ze(_))
      return _.value;
    if (/* @__PURE__ */ Rn(_))
      return u(_);
    if (Ie(_))
      return a ? a(_, 2) : _();
  })) : Ie(e) ? t ? d = a ? () => a(e, 2) : e : d = () => {
    if (f) {
      Xt();
      try {
        f();
      } finally {
        Kt();
      }
    }
    const _ = Ln;
    Ln = c;
    try {
      return a ? a(e, 3, [p]) : e(p);
    } finally {
      Ln = _;
    }
  } : d = Wt, t && i) {
    const _ = d, F = i === !0 ? 1 / 0 : i;
    d = () => Cn(_(), F);
  }
  const v = Ns(), P = () => {
    c.stop(), v && v.active && Os(v.effects, c);
  };
  if (o && t) {
    const _ = t;
    t = (...F) => {
      try {
        return _(...F);
      } finally {
        P();
      }
    };
  }
  let b = g ? new Array(e.length).fill(ai) : ai;
  const S = (_) => {
    if (!(!(c.flags & 1) || !c.dirty && !_))
      if (t) {
        const F = c.run();
        if (_ || i || h || (g ? F.some((N, C) => Bt(N, b[C])) : Bt(F, b))) {
          const N = Ln;
          Xt();
          try {
            f && f(), Ln = c;
            const C = [
              F,
              // pass undefined as the old value when it's changed for the first time
              b === ai ? void 0 : g && b[0] === ai ? [] : b,
              p
            ];
            b = F, a ? a(t, 3, C) : (
              // @ts-expect-error
              t(...C)
            );
          } finally {
            Ln = N, Kt();
          }
        }
      } else
        c.run();
  };
  return l && l(S), c = new wu(d), c.scheduler = s ? () => s(S, !1) : S, p = (_) => np(_, !1, c), f = c.onStop = () => {
    const _ = Ri.get(c);
    if (_) {
      if (a)
        a(_, 4);
      else
        for (const F of _) F();
      Ri.delete(c);
    }
  }, t ? r ? S(!0) : b = c.run() : s ? s(S.bind(null, !0), !0) : c.run(), P.pause = c.pause.bind(c), P.resume = c.resume.bind(c), P.stop = P, P;
}
function Cn(e, t = 1 / 0, n) {
  if (t <= 0 || !Be(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ ze(e))
    Cn(e.value, t, n);
  else if (ve(e))
    for (let r = 0; r < e.length; r++)
      Cn(e[r], t, n);
  else if (Ci(e) || An(e))
    e.forEach((r) => {
      Cn(r, t, n);
    });
  else if (yu(e)) {
    for (const r in e)
      Cn(e[r], t, n);
    for (const r of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, r) && Cn(e[r], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function ti(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (i) {
    io(i, t, n);
  }
}
function $t(e, t, n, r) {
  if (Ie(e)) {
    const i = ti(e, t, n, r);
    return i && hu(i) && i.catch((o) => {
      io(o, t, n);
    }), i;
  }
  if (ve(e)) {
    const i = [];
    for (let o = 0; o < e.length; o++)
      i.push($t(e[o], t, n, r));
    return i;
  }
}
function io(e, t, n, r = !0) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Ue;
  if (t) {
    let l = t.parent;
    const a = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; l; ) {
      const c = l.ec;
      if (c) {
        for (let d = 0; d < c.length; d++)
          if (c[d](e, a, u) === !1)
            return;
      }
      l = l.parent;
    }
    if (o) {
      Xt(), ti(o, null, 10, [
        e,
        a,
        u
      ]), Kt();
      return;
    }
  }
  ip(e, n, i, r, s);
}
function ip(e, t, n, r = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const pt = [];
let Ot = -1;
const qt = [];
let Sn = null, ur = 0;
const ju = /* @__PURE__ */ Promise.resolve();
let Ti = null;
function mt(e) {
  const t = Ti || ju;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function op(e) {
  let t = Ot + 1, n = pt.length;
  for (; t < n; ) {
    const r = t + n >>> 1, i = pt[r], o = Wr(i);
    o < e || o === e && i.flags & 2 ? t = r + 1 : n = r;
  }
  return t;
}
function Hs(e) {
  if (!(e.flags & 1)) {
    const t = Wr(e), n = pt[pt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Wr(n) ? pt.push(e) : pt.splice(op(t), 0, e), e.flags |= 1, zu();
  }
}
function zu() {
  Ti || (Ti = ju.then(Ku));
}
function sp(e) {
  if (!ve(e))
    Sn && e.id === -1 ? Sn.splice(ur + 1, 0, e) : e.flags & 1 || (qt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      qt.push(e[t]);
  zu();
}
function Wu(e, t, n, r = Ot + 1) {
  for (; r < pt.length; r++) {
    const i = pt[r];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t))
        continue;
      pt.splice(r, 1), r = e ? r - 1 : Ot, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function Xu(e, t, n = 0) {
  if (qt.length) {
    let r = qt, i = 0;
    if (t) {
      r = [];
      for (let s = 0; s < qt.length; s++) {
        const l = qt[s];
        (l.i !== void 0 ? !l.i || l.i.uid < n : t.has(l)) ? qt[i++] = l : r.push(l);
      }
    }
    const o = [...new Set(r)].sort((s, l) => Wr(s) - Wr(l));
    if (qt.length = i, Sn) {
      for (let s = 0; s < o.length; s++)
        Sn.push(o[s]);
      return;
    }
    for (Sn = o, ur = 0; ur < Sn.length; ur++) {
      const s = Sn[ur];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    Sn = null, ur = 0;
  }
}
let Eo = !1;
function lp(e, t) {
  if (Eo) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(qt);
  e(), Eo = !0;
  try {
    Wu(void 0, t), Xu(void 0, n, t);
  } finally {
    Eo = !1;
  }
}
const Wr = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ku(e) {
  try {
    for (Ot = 0; Ot < pt.length; Ot++) {
      const t = pt[Ot];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), ti(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ot < pt.length; Ot++) {
      const t = pt[Ot];
      t && (t.flags &= -2);
    }
    Ot = -1, pt.length = 0, Xu(), Ti = null, (pt.length || qt.length) && Ku();
  }
}
let ht = null, Yu = null;
function ki(e) {
  const t = ht;
  return ht = e, Yu = e && e.type.__scopeId || null, t;
}
function ue(e, t = ht, n) {
  if (!t || e._n)
    return e;
  const r = (...i) => {
    r._d && Oi(-1);
    const o = ki(t), s = dn.length;
    let l;
    try {
      l = e(...i);
    } finally {
      for (let a = dn.length; a > s; a--) Xs();
      ki(o), r._d && Oi(1);
    }
    return l;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function Fn(e, t, n, r) {
  const i = e.dirs, o = t && t.dirs;
  for (let s = 0; s < i.length; s++) {
    const l = i[s];
    o && (l.oldValue = o[s].value);
    let a = l.dir[r];
    a && (Xt(), $t(a, n, 8, [
      e.el,
      l,
      e,
      t
    ]), Kt());
  }
}
function pr(e, t) {
  if (at) {
    let n = at.provides;
    const r = at.parent && at.parent.provides;
    r === n && (n = at.provides = Object.create(r)), n[e] = t;
  }
}
function Ct(e, t, n = !1) {
  const r = en();
  if (r || hr) {
    let i = hr ? hr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && Ie(t) ? t.call(r && r.proxy) : t;
  }
}
const ap = /* @__PURE__ */ Symbol.for("v-scx"), up = () => Ct(ap);
function Pt(e, t) {
  return oo(e, null, t);
}
function Zu(e, t) {
  return oo(
    e,
    null,
    { flush: "post" }
  );
}
function Ae(e, t, n) {
  return oo(e, t, n);
}
function oo(e, t, n = Ue) {
  const { immediate: r, deep: i, flush: o, once: s } = n, l = it({}, n), a = t && r || !t && o !== "post";
  let u;
  if (Kr) {
    if (o === "sync") {
      const p = up();
      u = p.__watcherHandles || (p.__watcherHandles = []);
    } else if (!a) {
      const p = () => {
      };
      return p.stop = Wt, p.resume = Wt, p.pause = Wt, p;
    }
  }
  const c = at;
  l.call = (p, h, g) => $t(p, c, h, g);
  let d = !1;
  o === "post" ? l.scheduler = (p) => {
    p.i = c, ct(p, c && c.suspense);
  } : o !== "sync" && (d = !0, l.scheduler = (p, h) => {
    h ? p() : Hs(p);
  }), l.augmentJob = (p) => {
    t && (p.flags |= 4), d && (p.flags |= 2, c && (p.id = c.uid, p.i = c));
  };
  const f = rp(e, t, l);
  return Kr && (u ? u.push(f) : a && f()), f;
}
function cp(e, t, n) {
  const r = this.proxy, i = Le(e) ? e.includes(".") ? Ju(r, e) : () => r[e] : e.bind(r, r);
  let o;
  Ie(t) ? o = t : (o = t.handler, n = t);
  const s = ni(this), l = oo(i, o.bind(r), n);
  return s(), l;
}
function Ju(e, t) {
  const n = t.split(".");
  return () => {
    let r = e;
    for (let i = 0; i < n.length && r; i++)
      r = r[n[i]];
    return r;
  };
}
const _n = /* @__PURE__ */ new WeakMap(), Qu = /* @__PURE__ */ Symbol("_vte"), so = (e) => e.__isTeleport, Hn = (e) => e && (e.disabled || e.disabled === ""), dp = (e) => e && (e.defer || e.defer === ""), Rl = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Tl = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, ls = (e, t) => {
  const n = e && e.to;
  return Le(n) ? t ? t(n) : null : n;
}, fp = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, r, i, o, s, l, a, u) {
    const {
      mc: c,
      pc: d,
      pbc: f,
      o: { insert: p, querySelector: h, createText: g, createComment: v, parentNode: P }
    } = u, b = Hn(t.props);
    let { dynamicChildren: S } = t;
    const _ = (C, A, z) => {
      C.shapeFlag & 16 && c(
        C.children,
        A,
        z,
        i,
        o,
        s,
        l,
        a
      );
    }, F = (C = t) => {
      const A = Hn(C.props), z = C.target = ls(C.props, h), R = as(z, C, g, p);
      z && (s !== "svg" && Rl(z) ? s = "svg" : s !== "mathml" && Tl(z) && (s = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(z), A || (_(C, z, R), Or(C, !1)));
    }, N = (C) => {
      const A = () => {
        if (_n.get(C) === A) {
          if (_n.delete(C), Hn(C.props)) {
            const z = P(C.el) || n;
            _(C, z, C.anchor), Or(C, !0);
          }
          F(C);
        }
      };
      _n.set(C, A), ct(A, o);
    };
    if (e == null) {
      const C = t.el = g(""), A = t.anchor = g("");
      if (p(C, n, r), p(A, n, r), dp(t.props) || o && o.pendingBranch) {
        N(t);
        return;
      }
      b && (_(t, n, A), Or(t, !0)), F();
    } else {
      t.el = e.el;
      const C = t.anchor = e.anchor, A = _n.get(e);
      if (A) {
        A.flags |= 8, _n.delete(e), N(t);
        return;
      }
      t.targetStart = e.targetStart;
      const z = t.target = e.target, R = t.targetAnchor = e.targetAnchor, L = Hn(e.props), Z = L ? n : z, te = L ? C : R;
      if (s === "svg" || Rl(z) ? s = "svg" : (s === "mathml" || Tl(z)) && (s = "mathml"), S ? (f(
        e.dynamicChildren,
        S,
        Z,
        i,
        o,
        s,
        l
      ), Ws(e, t, !0)) : a || d(
        e,
        t,
        Z,
        te,
        i,
        o,
        s,
        l,
        !1
      ), b)
        L ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ui(
          t,
          n,
          C,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const me = ls(t.props, h);
        me && (t.target = me, ui(
          t,
          me,
          null,
          u,
          0
        ));
      } else L && ui(
        t,
        z,
        R,
        u,
        1
      );
      Or(t, b);
    }
  },
  remove(e, t, n, { um: r, o: { remove: i } }, o) {
    const {
      shapeFlag: s,
      children: l,
      anchor: a,
      targetStart: u,
      targetAnchor: c,
      target: d,
      props: f
    } = e, p = Hn(f), h = o || !p, g = _n.get(e);
    if (g && (g.flags |= 8, _n.delete(e)), d && (i(u), i(c)), o && i(a), !g && (p || d) && s & 16)
      for (let v = 0; v < l.length; v++) {
        const P = l[v];
        r(
          P,
          t,
          n,
          h,
          !!P.dynamicChildren
        );
      }
  },
  move: ui,
  hydrate: pp
};
function ui(e, t, n, { o: { insert: r }, m: i }, o = 2) {
  o === 0 && (e.targetStart && r(e.targetStart, t, n), r(e.targetAnchor, t, n), n = e.targetAnchor);
  const { el: s, anchor: l, shapeFlag: a, children: u, props: c } = e, d = o === 2;
  if (d && r(s, t, n), !_n.has(e) && (!d || Hn(c)) && a & 16)
    for (let f = 0; f < u.length; f++)
      i(
        u[f],
        t,
        n,
        2
      );
  d && r(l, t, n);
}
function pp(e, t, n, r, i, o, {
  o: { nextSibling: s, parentNode: l, querySelector: a, insert: u, createText: c }
}, d) {
  function f(v, P) {
    let b = P;
    for (; b; ) {
      if (b && b.nodeType === 8) {
        if (b.data === "teleport start anchor")
          t.targetStart = b;
        else if (b.data === "teleport anchor") {
          t.targetAnchor = b, v._lpa = t.targetAnchor && s(t.targetAnchor);
          break;
        }
      }
      b = s(b);
    }
  }
  function p(v, P) {
    P.anchor = d(
      s(v),
      P,
      l(v),
      n,
      r,
      i,
      o
    );
  }
  const h = t.target = ls(
    t.props,
    a
  ), g = Hn(t.props);
  if (h) {
    const v = h._lpa || h.firstChild;
    t.shapeFlag & 16 && (g ? (p(e, t), f(h, v), t.targetAnchor || as(
      h,
      t,
      c,
      u,
      // if target is the same as the main view, insert anchors before current node
      // to avoid hydrating mismatch
      l(e) === h ? e : null
    )) : (t.anchor = s(e), f(h, v), t.targetAnchor || as(h, t, c, u), d(
      v && s(v),
      t,
      h,
      n,
      r,
      i,
      o
    ))), Or(t, g);
  } else g && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = s(e));
  return t.anchor && s(t.anchor);
}
const ec = fp;
function Or(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let r, i;
    for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i; )
      r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
    n.ut();
  }
}
function as(e, t, n, r, i = null) {
  const o = t.targetStart = n(""), s = t.targetAnchor = n("");
  return o[Qu] = s, e && (r(o, e, i), r(s, e, i)), s;
}
const Do = /* @__PURE__ */ Symbol("_leaveCb");
function mp(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Tt) {
        t = n;
        break;
      }
  }
  return t;
}
function tc(e) {
  if (!Vs(e))
    return so(e.type) && e.children ? mp(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && Ie(n.default))
      return n.default();
  }
}
function Ei(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Ei(
      so(n.type) && tc(n) || n,
      t
    );
  } else if (e.shapeFlag & 128)
    e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  else if (e.transition = t, e.type === be && ve(e.children)) {
    const n = hc(e.children, !1);
    n && Ei(n, t);
  }
}
function us(e) {
  if (e.component)
    return us(e.component.subTree);
  if (e.type === be) {
    const t = ve(e.children) && hc(e.children, !1);
    return t ? us(t) : void 0;
  }
  if (e.type !== Tt)
    return e;
}
// @__NO_SIDE_EFFECTS__
function Ce(e, t) {
  return Ie(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    it({ name: e.name }, t, { setup: e })
  ) : e;
}
function Ii() {
  const e = en();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function nc(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function kl(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Di = /* @__PURE__ */ new WeakMap();
function Hr(e, t, n, r, i = !1) {
  if (ve(e)) {
    e.forEach(
      (g, v) => Hr(
        g,
        t && (ve(t) ? t[v] : t),
        n,
        r,
        i
      )
    );
    return;
  }
  if (mr(r) && !i) {
    r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Hr(e, t, n, r.component.subTree);
    return;
  }
  const o = r.shapeFlag & 4 ? Ks(r.component) : r.el, s = i ? null : o, { i: l, r: a } = e, u = t && t.r, c = l.refs === Ue ? l.refs = {} : l.refs, d = l.setupState, f = /* @__PURE__ */ De(d), p = d === Ue ? mu : (g) => kl(c, g) ? !1 : Me(f, g), h = (g, v) => !(v && kl(c, v));
  if (u != null && u !== a) {
    if (El(t), Le(u))
      c[u] = null, p(u) && (d[u] = null);
    else if (/* @__PURE__ */ ze(u)) {
      const g = t;
      h(u, g.k) && (u.value = null), g.k && (c[g.k] = null);
    }
  }
  if (Ie(a))
    ti(a, l, 12, [s, c]);
  else {
    const g = Le(a), v = /* @__PURE__ */ ze(a);
    if (g || v) {
      const P = () => {
        if (e.f) {
          const b = g ? p(a) ? d[a] : c[a] : h() || !e.k ? a.value : c[e.k];
          if (i)
            ve(b) && Os(b, o);
          else if (ve(b))
            b.includes(o) || b.push(o);
          else if (g)
            c[a] = [o], p(a) && (d[a] = c[a]);
          else {
            const S = [o];
            h(a, e.k) && (a.value = S), e.k && (c[e.k] = S);
          }
        } else g ? (c[a] = s, p(a) && (d[a] = s)) : v && (h(a, e.k) && (a.value = s), e.k && (c[e.k] = s));
      };
      if (s) {
        const b = () => {
          P(), Di.delete(e);
        };
        b.id = -1, Di.set(e, b), ct(b, n);
      } else
        El(e), P();
    }
  }
}
function El(e) {
  const t = Di.get(e);
  t && (t.flags |= 8, Di.delete(e));
}
Yi().requestIdleCallback;
Yi().cancelIdleCallback;
const mr = (e) => !!e.type.__asyncLoader, Vs = (e) => e.type.__isKeepAlive;
function rc(e, t) {
  oc(e, "a", t);
}
function ic(e, t) {
  oc(e, "da", t);
}
function oc(e, t, n = at) {
  const r = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (lo(t, r, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      Vs(i.parent.vnode) && hp(r, t, n, i), i = i.parent;
  }
}
function hp(e, t, n, r) {
  const i = lo(
    t,
    e,
    r,
    !0
    /* prepend */
  );
  Qn(() => {
    Os(r[t], i);
  }, n);
}
function lo(e, t, n = at, r = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), o = t.__weh || (t.__weh = (...s) => {
      Xt();
      const l = ni(n), a = $t(t, n, e, s);
      return l(), Kt(), a;
    });
    return r ? i.unshift(o) : i.push(o), o;
  }
}
const hn = (e) => (t, n = at) => {
  (!Kr || e === "sp") && lo(e, (...r) => t(...r), n);
}, gp = hn("bm"), Rt = hn("m"), yp = hn(
  "bu"
), sc = hn("u"), Xn = hn(
  "bum"
), Qn = hn("um"), vp = hn(
  "sp"
), bp = hn("rtg"), Pp = hn("rtc");
function Ip(e, t = at) {
  lo("ec", e, t);
}
const lc = "components";
function _p(e, t) {
  return uc(lc, e, !0, t) || e;
}
const ac = /* @__PURE__ */ Symbol.for("v-ndc");
function qs(e) {
  return Le(e) ? uc(lc, e, !1) || e : e || ac;
}
function uc(e, t, n = !0, r = !1) {
  const i = ht || at;
  if (i) {
    const o = i.type;
    {
      const l = sm(
        o,
        !1
      );
      if (l && (l === t || l === rt(t) || l === Ki(rt(t))))
        return o;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      Dl(i[e] || o[e], t) || // global registration
      Dl(i.appContext[e], t)
    );
    return !s && r ? o : s;
  }
}
function Dl(e, t) {
  return e && (e[t] || e[rt(t)] || e[Ki(rt(t))]);
}
function Je(e, t, n, r) {
  let i;
  const o = n, s = ve(e);
  if (s || Le(e)) {
    const l = s && /* @__PURE__ */ Rn(e);
    let a = !1, u = !1;
    l && (a = !/* @__PURE__ */ xt(e), u = /* @__PURE__ */ Yt(e), e = Qi(e)), i = new Array(e.length);
    for (let c = 0, d = e.length; c < d; c++)
      i[c] = t(
        a ? u ? kn(Dt(e[c])) : Dt(e[c]) : e[c],
        c,
        void 0,
        o
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      i = [];
    else {
      i = new Array(e);
      for (let l = 0; l < e; l++)
        i[l] = t(l + 1, l, void 0, o);
    }
  else if (Be(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (l, a) => t(l, a, void 0, o)
      );
    else {
      const l = Object.keys(e);
      i = new Array(l.length);
      for (let a = 0, u = l.length; a < u; a++) {
        const c = l[a];
        i[a] = t(e[c], c, a, o);
      }
    }
  else
    i = [];
  return i;
}
function ke(e, t, n, r, i, o) {
  if (n == null && (n = {}), ht.ce || ht.parent && mr(ht.parent) && ht.parent.ce) {
    const u = n, c = Object.keys(u).length > 0;
    return O(), _e(
      be,
      null,
      [Pe("slot", u, r)],
      c ? -2 : 64
    );
  }
  let s = e[t];
  s && s._c && (s._d = !1);
  const l = dn.length;
  O();
  let a;
  try {
    const u = s && cc(s(n)), c = n.key || o || // slot content array of a dynamic conditional slot may have a branch
    // key attached in the `createSlots` helper, respect that
    u && u.key;
    a = _e(
      be,
      {
        key: (c && !At(c) ? c : `_${t}`) + // #7256 force differentiate fallback content from actual content
        (!u && r ? "_fb" : "")
      },
      u || (r ? r() : []),
      u && e._ === 1 ? 64 : -2
    );
  } catch (u) {
    for (let c = dn.length; c > l; c--) Xs();
    throw u;
  } finally {
    s && s._c && (s._d = !0);
  }
  return a.scopeId && (a.slotScopeIds = [a.scopeId + "-s"]), a;
}
function cc(e) {
  return e.some((t) => Pr(t) ? !(t.type === Tt || t.type === be && !cc(t.children)) : !0) ? e : null;
}
function Sp(e, t) {
  const n = {};
  for (const r in e)
    n[Ur(r)] = e[r];
  return n;
}
const cs = (e) => e ? kc(e) ? Ks(e) : cs(e.parent) : null, Vr = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ it(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => cs(e.parent),
    $root: (e) => cs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => fc(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Hs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = mt.bind(e.proxy)),
    $watch: (e) => cp.bind(e)
  })
), Mo = (e, t) => e !== Ue && !e.__isScriptSetup && Me(e, t), wp = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: i, props: o, accessCache: s, type: l, appContext: a } = e;
    if (t[0] !== "$") {
      const f = s[t];
      if (f !== void 0)
        switch (f) {
          case 1:
            return r[t];
          case 2:
            return i[t];
          case 4:
            return n[t];
          case 3:
            return o[t];
        }
      else {
        if (Mo(r, t))
          return s[t] = 1, r[t];
        if (i !== Ue && Me(i, t))
          return s[t] = 2, i[t];
        if (Me(o, t))
          return s[t] = 3, o[t];
        if (n !== Ue && Me(n, t))
          return s[t] = 4, n[t];
        fs && (s[t] = 0);
      }
    }
    const u = Vr[t];
    let c, d;
    if (u)
      return t === "$attrs" && lt(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (c = l.__cssModules) && (c = c[t])
    )
      return c;
    if (n !== Ue && Me(n, t))
      return s[t] = 4, n[t];
    if (
      // global properties
      d = a.config.globalProperties, Me(d, t)
    )
      return d[t];
  },
  set({ _: e }, t, n) {
    const { data: r, setupState: i, ctx: o } = e;
    return Mo(i, t) ? (i[t] = n, !0) : r !== Ue && Me(r, t) ? (r[t] = n, !0) : Me(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: o, type: s }
  }, l) {
    let a;
    return !!(n[l] || e !== Ue && l[0] !== "$" && Me(e, l) || Mo(t, l) || Me(o, l) || Me(r, l) || Me(Vr, l) || Me(i.config.globalProperties, l) || (a = s.__cssModules) && a[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Me(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function xp() {
  return Cp().attrs;
}
function Cp(e) {
  const t = en();
  return t.setupContext || (t.setupContext = Dc(t));
}
function ds(e) {
  return ve(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Ap(e, t) {
  const n = ds(e);
  for (const r in t) {
    if (r.startsWith("__skip")) continue;
    let i = n[r];
    i ? ve(i) || Ie(i) ? i = n[r] = { type: i, default: t[r] } : i.default = t[r] : i === null && (i = n[r] = { default: t[r] }), i && t[`__skip_${r}`] && (i.skipFactory = !0);
  }
  return n;
}
let fs = !0;
function Rp(e) {
  const t = fc(e), n = e.proxy, r = e.ctx;
  fs = !1, t.beforeCreate && Ml(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: o,
    methods: s,
    watch: l,
    provide: a,
    inject: u,
    // lifecycle
    created: c,
    beforeMount: d,
    mounted: f,
    beforeUpdate: p,
    updated: h,
    activated: g,
    deactivated: v,
    beforeDestroy: P,
    beforeUnmount: b,
    destroyed: S,
    unmounted: _,
    render: F,
    renderTracked: N,
    renderTriggered: C,
    errorCaptured: A,
    serverPrefetch: z,
    // public API
    expose: R,
    inheritAttrs: L,
    // assets
    components: Z,
    directives: te,
    filters: me
  } = t;
  if (u && Tp(u, r, null), s)
    for (const x in s) {
      const q = s[x];
      Ie(q) && (r[x] = q.bind(n));
    }
  if (i) {
    const x = i.call(n, n);
    Be(x) && (e.data = /* @__PURE__ */ Et(x));
  }
  if (fs = !0, o)
    for (const x in o) {
      const q = o[x], pe = Ie(q) ? q.bind(n, n) : Ie(q.get) ? q.get.bind(n, n) : Wt, J = !Ie(q) && Ie(q.set) ? q.set.bind(n) : Wt, Se = D({
        get: pe,
        set: J
      });
      Object.defineProperty(r, x, {
        enumerable: !0,
        configurable: !0,
        get: () => Se.value,
        set: (de) => Se.value = de
      });
    }
  if (l)
    for (const x in l)
      dc(l[x], r, n, x);
  if (a) {
    const x = Ie(a) ? a.call(n) : a;
    Reflect.ownKeys(x).forEach((q) => {
      pr(q, x[q]);
    });
  }
  c && Ml(c, e, "c");
  function H(x, q) {
    ve(q) ? q.forEach((pe) => x(pe.bind(n))) : q && x(q.bind(n));
  }
  if (H(gp, d), H(Rt, f), H(yp, p), H(sc, h), H(rc, g), H(ic, v), H(Ip, A), H(Pp, N), H(bp, C), H(Xn, b), H(Qn, _), H(vp, z), ve(R))
    if (R.length) {
      const x = e.exposed || (e.exposed = {});
      R.forEach((q) => {
        Object.defineProperty(x, q, {
          get: () => n[q],
          set: (pe) => n[q] = pe,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  F && e.render === Wt && (e.render = F), L != null && (e.inheritAttrs = L), Z && (e.components = Z), te && (e.directives = te), z && nc(e);
}
function Tp(e, t, n = Wt) {
  ve(e) && (e = ps(e));
  for (const r in e) {
    const i = e[r];
    let o;
    Be(i) ? "default" in i ? o = Ct(
      i.from || r,
      i.default,
      !0
    ) : o = Ct(i.from || r) : o = Ct(i), /* @__PURE__ */ ze(o) ? Object.defineProperty(t, r, {
      enumerable: !0,
      configurable: !0,
      get: () => o.value,
      set: (s) => o.value = s
    }) : t[r] = o;
  }
}
function Ml(e, t, n) {
  $t(
    ve(e) ? e.map((r) => r.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function dc(e, t, n, r) {
  let i = r.includes(".") ? Ju(n, r) : () => n[r];
  if (Le(e)) {
    const o = t[e];
    Ie(o) && Ae(i, o);
  } else if (Ie(e))
    Ae(i, e.bind(n));
  else if (Be(e))
    if (ve(e))
      e.forEach((o) => dc(o, t, n, r));
    else {
      const o = Ie(e.handler) ? e.handler.bind(n) : t[e.handler];
      Ie(o) && Ae(i, o, e);
    }
}
function fc(e) {
  const t = e.type, { mixins: n, extends: r } = t, {
    mixins: i,
    optionsCache: o,
    config: { optionMergeStrategies: s }
  } = e.appContext, l = o.get(t);
  let a;
  return l ? a = l : !i.length && !n && !r ? a = t : (a = {}, i.length && i.forEach(
    (u) => Mi(a, u, s, !0)
  ), Mi(a, t, s)), Be(t) && o.set(t, a), a;
}
function Mi(e, t, n, r = !1) {
  const { mixins: i, extends: o } = t;
  o && Mi(e, o, n, !0), i && i.forEach(
    (s) => Mi(e, s, n, !0)
  );
  for (const s in t)
    if (!(r && s === "expose")) {
      const l = kp[s] || n && n[s];
      e[s] = l ? l(e[s], t[s]) : t[s];
    }
  return e;
}
const kp = {
  data: Ol,
  props: Bl,
  emits: Bl,
  // objects
  methods: Br,
  computed: Br,
  // lifecycle
  beforeCreate: ut,
  created: ut,
  beforeMount: ut,
  mounted: ut,
  beforeUpdate: ut,
  updated: ut,
  beforeDestroy: ut,
  beforeUnmount: ut,
  destroyed: ut,
  unmounted: ut,
  activated: ut,
  deactivated: ut,
  errorCaptured: ut,
  serverPrefetch: ut,
  // assets
  components: Br,
  directives: Br,
  // watch
  watch: Dp,
  // provide / inject
  provide: Ol,
  inject: Ep
};
function Ol(e, t) {
  return t ? e ? function() {
    return it(
      Ie(e) ? e.call(this, this) : e,
      Ie(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Ep(e, t) {
  return Br(ps(e), ps(t));
}
function ps(e) {
  if (ve(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function ut(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Br(e, t) {
  return e ? it(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Bl(e, t) {
  return e ? ve(e) && ve(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : it(
    /* @__PURE__ */ Object.create(null),
    ds(e),
    ds(t ?? {})
  ) : t;
}
function Dp(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = it(/* @__PURE__ */ Object.create(null), e);
  for (const r in t)
    n[r] = ut(e[r], t[r]);
  return n;
}
function pc() {
  return {
    app: null,
    config: {
      isNativeTag: mu,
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
let Mp = 0;
function Op(e, t) {
  return function(r, i = null) {
    Ie(r) || (r = it({}, r)), i != null && !Be(i) && (i = null);
    const o = pc(), s = /* @__PURE__ */ new WeakSet(), l = [];
    let a = !1;
    const u = o.app = {
      _uid: Mp++,
      _component: r,
      _props: i,
      _container: null,
      _context: o,
      _instance: null,
      version: cm,
      get config() {
        return o.config;
      },
      set config(c) {
      },
      use(c, ...d) {
        return s.has(c) || (c && Ie(c.install) ? (s.add(c), c.install(u, ...d)) : Ie(c) && (s.add(c), c(u, ...d))), u;
      },
      mixin(c) {
        return o.mixins.includes(c) || o.mixins.push(c), u;
      },
      component(c, d) {
        return d ? (o.components[c] = d, u) : o.components[c];
      },
      directive(c, d) {
        return d ? (o.directives[c] = d, u) : o.directives[c];
      },
      mount(c, d, f) {
        if (!a) {
          const p = u._ceVNode || Pe(r, i);
          return p.appContext = o, f === !0 ? f = "svg" : f === !1 && (f = void 0), e(p, c, f), a = !0, u._container = c, c.__vue_app__ = u, Ks(p.component);
        }
      },
      onUnmount(c) {
        l.push(c);
      },
      unmount() {
        a && ($t(
          l,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(c, d) {
        return o.provides[c] = d, u;
      },
      runWithContext(c) {
        const d = hr;
        hr = u;
        try {
          return c();
        } finally {
          hr = d;
        }
      }
    };
    return u;
  };
}
let hr = null;
const Bp = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${rt(t)}Modifiers`] || e[`${Mn(t)}Modifiers`];
function Fp(e, t, ...n) {
  if (e.isUnmounted) return;
  const r = e.vnode.props || Ue;
  let i = n;
  const o = t.startsWith("update:"), s = o && Bp(r, t.slice(7));
  s && (s.trim && (i = n.map((c) => Le(c) ? c.trim() : c)), s.number && (i = i.map(Pf)));
  let l, a = r[l = Ur(t)] || // also try camelCase event handler (#2249)
  r[l = Ur(rt(t))];
  !a && o && (a = r[l = Ur(Mn(t))]), a && $t(
    a,
    e,
    6,
    i
  );
  const u = r[l + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, $t(
      u,
      e,
      6,
      i
    );
  }
}
const Np = /* @__PURE__ */ new WeakMap();
function mc(e, t, n = !1) {
  const r = n ? Np : t.emitsCache, i = r.get(e);
  if (i !== void 0)
    return i;
  const o = e.emits;
  let s = {}, l = !1;
  if (!Ie(e)) {
    const a = (u) => {
      const c = mc(u, t, !0);
      c && (l = !0, it(s, c));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !o && !l ? (Be(e) && r.set(e, null), null) : (ve(o) ? o.forEach((a) => s[a] = null) : it(s, o), Be(e) && r.set(e, s), s);
}
function ao(e, t) {
  return !e || !ji(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), Me(e, t[0].toLowerCase() + t.slice(1)) || Me(e, Mn(t)) || Me(e, t));
}
function Fl(e) {
  const {
    type: t,
    vnode: n,
    proxy: r,
    withProxy: i,
    propsOptions: [o],
    slots: s,
    attrs: l,
    emit: a,
    render: u,
    renderCache: c,
    props: d,
    data: f,
    setupState: p,
    ctx: h,
    inheritAttrs: g
  } = e, v = ki(e);
  let P, b;
  try {
    if (n.shapeFlag & 4) {
      const _ = i || r, F = _;
      P = jt(
        u.call(
          F,
          _,
          c,
          d,
          p,
          f,
          h
        )
      ), b = l;
    } else {
      const _ = t;
      P = jt(
        _.length > 1 ? _(
          d,
          { attrs: l, slots: s, emit: a }
        ) : _(
          d,
          null
        )
      ), b = t.props ? l : $p(l);
    }
  } catch (_) {
    dn.length = 0, io(_, e, 1), P = Pe(Tt);
  }
  let S = P;
  if (b && g !== !1) {
    const _ = Object.keys(b), { shapeFlag: F } = S;
    _.length && F & 7 && (o && _.some(zi) && (b = Up(
      b,
      o
    )), S = Kn(S, b, !1, !0));
  }
  if (n.dirs && (S = Kn(S, null, !1, !0), S.dirs = S.dirs ? S.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const _ = so(S.type) && tc(S) || S;
    Ei(_, n.transition);
  }
  return P = S, ki(v), P;
}
function hc(e, t = !0) {
  let n;
  for (let r = 0; r < e.length; r++) {
    const i = e[r];
    if (Pr(i)) {
      if (i.type !== Tt || i.children === "v-if") {
        if (n)
          return;
        n = i;
      }
    } else
      return;
  }
  return n;
}
const $p = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ji(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Up = (e, t) => {
  const n = {};
  for (const r in e)
    (!zi(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
  return n;
};
function Gp(e, t, n) {
  const { props: r, children: i, component: o } = e, { props: s, children: l, patchFlag: a } = t, u = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return r ? Nl(r, s, u) : !!s;
    if (a & 8) {
      const c = t.dynamicProps;
      for (let d = 0; d < c.length; d++) {
        const f = c[d];
        if (gc(s, r, f) && !ao(u, f))
          return !0;
      }
    }
  } else
    return (i || l) && (!l || !l.$stable) ? !0 : r === s ? !1 : r ? s ? Nl(r, s, u) : !0 : !!s;
  return !1;
}
function Nl(e, t, n) {
  const r = Object.keys(t);
  if (r.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < r.length; i++) {
    const o = r[i];
    if (!Me(e, o) || gc(t, e, o) && !ao(n, o))
      return !0;
  }
  return !1;
}
function gc(e, t, n) {
  const r = e[n], i = t[n];
  return n === "style" && Be(r) && Be(i) ? !Zi(r, i) : r !== i;
}
function Lp({ vnode: e, parent: t, suspense: n }, r) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = r, e = i), i === e)
      (e = t.vnode).el = r, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = r);
}
const yc = {}, vc = () => Object.create(yc), bc = (e) => Object.getPrototypeOf(e) === yc;
function Hp(e, t, n, r = !1) {
  const i = {}, o = vc();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Pc(e, t, i, o);
  for (const s in e.propsOptions[0])
    s in i || (i[s] = void 0);
  n ? e.props = r ? i : /* @__PURE__ */ Lu(i) : e.type.props ? e.props = i : e.props = o, e.attrs = o;
}
function Vp(e, t, n, r) {
  const {
    props: i,
    attrs: o,
    vnode: { patchFlag: s }
  } = e, l = /* @__PURE__ */ De(i), [a] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (r || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const c = e.vnode.dynamicProps;
      for (let d = 0; d < c.length; d++) {
        let f = c[d];
        if (ao(e.emitsOptions, f))
          continue;
        const p = t[f];
        if (a)
          if (Me(o, f))
            p !== o[f] && (o[f] = p, u = !0);
          else {
            const h = rt(f);
            i[h] = ms(
              a,
              l,
              h,
              p,
              e,
              !1
            );
          }
        else
          p !== o[f] && (o[f] = p, u = !0);
      }
    }
  } else {
    Pc(e, t, i, o) && (u = !0);
    let c;
    for (const d in l)
      (!t || // for camelCase
      !Me(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = Mn(d)) === d || !Me(t, c))) && (a ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[c] !== void 0) && (i[d] = ms(
        a,
        l,
        d,
        void 0,
        e,
        !0
      )) : delete i[d]);
    if (o !== l)
      for (const d in o)
        (!t || !Me(t, d)) && (delete o[d], u = !0);
  }
  u && cn(e.attrs, "set", "");
}
function Pc(e, t, n, r) {
  const [i, o] = e.propsOptions;
  let s = !1, l;
  if (t)
    for (let a in t) {
      if ($r(a))
        continue;
      const u = t[a];
      let c;
      i && Me(i, c = rt(a)) ? !o || !o.includes(c) ? n[c] = u : (l || (l = {}))[c] = u : ao(e.emitsOptions, a) || (!(a in r) || u !== r[a]) && (r[a] = u, s = !0);
    }
  if (o) {
    const a = /* @__PURE__ */ De(n), u = l || Ue;
    for (let c = 0; c < o.length; c++) {
      const d = o[c];
      n[d] = ms(
        i,
        a,
        d,
        u[d],
        e,
        !Me(u, d)
      );
    }
  }
  return s;
}
function ms(e, t, n, r, i, o) {
  const s = e[n];
  if (s != null) {
    const l = Me(s, "default");
    if (l && r === void 0) {
      const a = s.default;
      if (s.type !== Function && !s.skipFactory && Ie(a)) {
        const { propsDefaults: u } = i;
        if (n in u)
          r = u[n];
        else {
          const c = ni(i);
          r = u[n] = a.call(
            null,
            t
          ), c();
        }
      } else
        r = a;
      i.ce && i.ce._setProp(n, r);
    }
    s[
      0
      /* shouldCast */
    ] && (o && !l ? r = !1 : s[
      1
      /* shouldCastTrue */
    ] && (r === "" || r === Mn(n)) && (r = !0));
  }
  return r;
}
const qp = /* @__PURE__ */ new WeakMap();
function Ic(e, t, n = !1) {
  const r = n ? qp : t.propsCache, i = r.get(e);
  if (i)
    return i;
  const o = e.props, s = {}, l = [];
  let a = !1;
  if (!Ie(e)) {
    const c = (d) => {
      a = !0;
      const [f, p] = Ic(d, t, !0);
      it(s, f), p && l.push(...p);
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!o && !a)
    return Be(e) && r.set(e, Vn), Vn;
  if (ve(o))
    for (let c = 0; c < o.length; c++) {
      const d = rt(o[c]);
      $l(d) && (s[d] = Ue);
    }
  else if (o)
    for (const c in o) {
      const d = rt(c);
      if ($l(d)) {
        const f = o[c], p = s[d] = ve(f) || Ie(f) ? { type: f } : it({}, f), h = p.type;
        let g = !1, v = !0;
        if (ve(h))
          for (let P = 0; P < h.length; ++P) {
            const b = h[P], S = Ie(b) && b.name;
            if (S === "Boolean") {
              g = !0;
              break;
            } else S === "String" && (v = !1);
          }
        else
          g = Ie(h) && h.name === "Boolean";
        p[
          0
          /* shouldCast */
        ] = g, p[
          1
          /* shouldCastTrue */
        ] = v, (g || Me(p, "default")) && l.push(d);
      }
    }
  const u = [s, l];
  return Be(e) && r.set(e, u), u;
}
function $l(e) {
  return e[0] !== "$" && !$r(e);
}
const js = (e) => e === "_" || e === "_ctx" || e === "$stable", zs = (e) => ve(e) ? e.map(jt) : [jt(e)], jp = (e, t, n) => {
  if (t._n)
    return t;
  const r = ue((...i) => zs(t(...i)), n);
  return r._c = !1, r;
}, _c = (e, t, n) => {
  const r = e._ctx;
  for (const i in e) {
    if (js(i)) continue;
    const o = e[i];
    if (Ie(o))
      t[i] = jp(i, o, r);
    else if (o != null) {
      const s = zs(o);
      t[i] = () => s;
    }
  }
}, Sc = (e, t) => {
  const n = zs(t);
  e.slots.default = () => n;
}, wc = (e, t, n) => {
  for (const r in t)
    (n || !js(r)) && (e[r] = t[r]);
}, zp = (e, t, n) => {
  const r = e.slots = vc();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (wc(r, t, n), n && vu(r, "_", i, !0)) : _c(t, r);
  } else t && Sc(e, t);
}, Wp = (e, t, n) => {
  const { vnode: r, slots: i } = e;
  let o = !0, s = Ue;
  if (r.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? o = !1 : wc(i, t, n) : (o = !t.$stable, _c(t, i)), s = t;
  } else t && (Sc(e, t), s = { default: 1 });
  if (o)
    for (const l in i)
      !js(l) && s[l] == null && delete i[l];
}, ct = Jp;
function Xp(e) {
  return Kp(e);
}
function Kp(e, t) {
  const n = Yi();
  n.__VUE__ = !0;
  const {
    insert: r,
    remove: i,
    patchProp: o,
    createElement: s,
    createText: l,
    createComment: a,
    setText: u,
    setElementText: c,
    parentNode: d,
    nextSibling: f,
    setScopeId: p = Wt,
    insertStaticContent: h
  } = e, g = (m, y, w, E = null, B = null, G = null, W = void 0, Q = null, K = !!y.dynamicChildren) => {
    if (m === y)
      return;
    m && !Er(m, y) && (E = k(m), de(m, B, G, !0), m = null), y.patchFlag === -2 && (K = !1, y.dynamicChildren = null), y.dynamicChildren && m && m.dynamicChildren && m.dynamicChildren.hasOnce && (y.dynamicChildren === Vn && (y.dynamicChildren = []), y.dynamicChildren.hasOnce = !0);
    const { type: V, ref: se, shapeFlag: ne } = y;
    switch (V) {
      case uo:
        v(m, y, w, E);
        break;
      case Tt:
        P(m, y, w, E);
        break;
      case Bo:
        m == null && b(y, w, E, W);
        break;
      case be:
        Z(
          m,
          y,
          w,
          E,
          B,
          G,
          W,
          Q,
          K
        );
        break;
      default:
        ne & 1 ? F(
          m,
          y,
          w,
          E,
          B,
          G,
          W,
          Q,
          K
        ) : ne & 6 ? te(
          m,
          y,
          w,
          E,
          B,
          G,
          W,
          Q,
          K
        ) : (ne & 64 || ne & 128) && V.process(
          m,
          y,
          w,
          E,
          B,
          G,
          W,
          Q,
          K,
          U
        );
    }
    se != null && B ? Hr(se, m && m.ref, G, y || m, !y) : se == null && m && m.ref != null && Hr(m.ref, null, G, m, !0);
  }, v = (m, y, w, E) => {
    if (m == null)
      r(
        y.el = l(y.children),
        w,
        E
      );
    else {
      const B = y.el = m.el;
      y.children !== m.children && u(B, y.children);
    }
  }, P = (m, y, w, E) => {
    m == null ? r(
      y.el = a(y.children || ""),
      w,
      E
    ) : y.el = m.el;
  }, b = (m, y, w, E) => {
    [m.el, m.anchor] = h(
      m.children,
      y,
      w,
      E,
      m.el,
      m.anchor
    );
  }, S = ({ el: m, anchor: y }, w, E) => {
    let B;
    for (; m && m !== y; )
      B = f(m), r(m, w, E), m = B;
    r(y, w, E);
  }, _ = ({ el: m, anchor: y }) => {
    let w;
    for (; m && m !== y; )
      w = f(m), i(m), m = w;
    i(y);
  }, F = (m, y, w, E, B, G, W, Q, K) => {
    if (y.type === "svg" ? W = "svg" : y.type === "math" && (W = "mathml"), m == null)
      N(
        y,
        w,
        E,
        B,
        G,
        W,
        Q,
        K
      );
    else {
      const V = m.el && m.el._isVueCE ? m.el : null;
      try {
        V && V._beginPatch(), z(
          m,
          y,
          B,
          G,
          W,
          Q,
          K
        );
      } finally {
        V && V._endPatch();
      }
    }
  }, N = (m, y, w, E, B, G, W, Q) => {
    let K, V;
    const { props: se, shapeFlag: ne, transition: ce, dirs: ye } = m;
    if (K = m.el = s(
      m.type,
      G,
      se && se.is,
      se
    ), ne & 8 ? c(K, m.children) : ne & 16 && A(
      m.children,
      K,
      null,
      E,
      B,
      Oo(m, G),
      W,
      Q
    ), ye && Fn(m, null, E, "created"), C(K, m, m.scopeId, W, E), se) {
      for (const Fe in se)
        Fe !== "value" && !$r(Fe) && o(K, Fe, null, se[Fe], G, E);
      "value" in se && o(K, "value", null, se.value, G), (V = se.onVnodeBeforeMount) && Lt(V, E, m);
    }
    ye && Fn(m, null, E, "beforeMount");
    const Re = Yp(B, ce);
    Re && ce.beforeEnter(K), r(K, y, w), ((V = se && se.onVnodeMounted) || Re || ye) && ct(() => {
      try {
        V && Lt(V, E, m), Re && ce.enter(K), ye && Fn(m, null, E, "mounted");
      } finally {
      }
    }, B);
  }, C = (m, y, w, E, B) => {
    if (w && p(m, w), E)
      for (let G = 0; G < E.length; G++)
        p(m, E[G]);
    if (B) {
      let G = B.subTree;
      if (y === G || Cc(G.type) && (G.ssContent === y || G.ssFallback === y)) {
        const W = B.vnode;
        C(
          m,
          W,
          W.scopeId,
          W.slotScopeIds,
          B.parent
        );
      }
    }
  }, A = (m, y, w, E, B, G, W, Q, K = 0) => {
    for (let V = K; V < m.length; V++) {
      const se = m[V] = Q ? un(m[V]) : jt(m[V]);
      g(
        null,
        se,
        y,
        w,
        E,
        B,
        G,
        W,
        Q
      );
    }
  }, z = (m, y, w, E, B, G, W) => {
    const Q = y.el = m.el;
    let { patchFlag: K, dynamicChildren: V, dirs: se } = y;
    K |= m.patchFlag & 16;
    const ne = m.props || Ue, ce = y.props || Ue;
    let ye;
    if (w && Nn(w, !1), (ye = ce.onVnodeBeforeUpdate) && Lt(ye, w, y, m), se && Fn(y, m, w, "beforeUpdate"), w && Nn(w, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    V && (!m.dynamicChildren || m.dynamicChildren.length !== V.length) && (K = 0, W = !1, V = null), (ne.innerHTML && ce.innerHTML == null || ne.textContent && ce.textContent == null) && c(Q, ""), V ? R(
      m.dynamicChildren,
      V,
      Q,
      w,
      E,
      Oo(y, B),
      G
    ) : W || q(
      m,
      y,
      Q,
      null,
      w,
      E,
      Oo(y, B),
      G,
      !1
    ), K > 0) {
      if (K & 16)
        L(Q, ne, ce, w, B);
      else if (K & 2 && ne.class !== ce.class && o(Q, "class", null, ce.class, B), K & 4 && o(Q, "style", ne.style, ce.style, B), K & 8) {
        const Re = y.dynamicProps;
        for (let Fe = 0; Fe < Re.length; Fe++) {
          const Ee = Re[Fe], Ve = ne[Ee], We = ce[Ee];
          (We !== Ve || Ee === "value") && o(Q, Ee, Ve, We, B, w);
        }
      }
      K & 1 && m.children !== y.children && c(Q, y.children);
    } else !W && V == null && L(Q, ne, ce, w, B);
    ((ye = ce.onVnodeUpdated) || se) && ct(() => {
      ye && Lt(ye, w, y, m), se && Fn(y, m, w, "updated");
    }, E);
  }, R = (m, y, w, E, B, G, W) => {
    for (let Q = 0; Q < y.length; Q++) {
      const K = m[Q], V = y[Q], se = K.el || hs(K), ne = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        se && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (K.type === be || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Er(K, V) || // - In the case of a component, it could contain anything.
        K.shapeFlag & 198) ? d(se) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          w
        )
      );
      g(
        K,
        V,
        ne,
        null,
        E,
        B,
        G,
        W,
        !0
      );
    }
  }, L = (m, y, w, E, B) => {
    if (y !== w) {
      if (y !== Ue)
        for (const G in y)
          !$r(G) && !(G in w) && o(
            m,
            G,
            y[G],
            null,
            B,
            E
          );
      for (const G in w) {
        if ($r(G)) continue;
        const W = w[G], Q = y[G];
        W !== Q && G !== "value" && o(m, G, Q, W, B, E);
      }
      "value" in w && o(m, "value", y.value, w.value, B);
    }
  }, Z = (m, y, w, E, B, G, W, Q, K) => {
    const V = y.el = m ? m.el : l(""), se = y.anchor = m ? m.anchor : l("");
    let { patchFlag: ne, dynamicChildren: ce, slotScopeIds: ye } = y;
    ye && (Q = Q ? Q.concat(ye) : ye), m == null ? (r(V, w, E), r(se, w, E), A(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      y.children || [],
      w,
      se,
      B,
      G,
      W,
      Q,
      K
    )) : ne > 0 && ne & 64 && ce && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    m.dynamicChildren && m.dynamicChildren.length === ce.length ? (R(
      m.dynamicChildren,
      ce,
      w,
      B,
      G,
      W,
      Q
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (y.key != null || B && y === B.subTree) && Ws(
      m,
      y,
      !0
      /* shallow */
    )) : q(
      m,
      y,
      w,
      se,
      B,
      G,
      W,
      Q,
      K
    );
  }, te = (m, y, w, E, B, G, W, Q, K) => {
    y.slotScopeIds = Q, m == null ? y.shapeFlag & 512 ? B.ctx.activate(
      y,
      w,
      E,
      W,
      K
    ) : me(
      y,
      w,
      E,
      B,
      G,
      W,
      K
    ) : M(m, y, K);
  }, me = (m, y, w, E, B, G, W) => {
    const Q = m.component = nm(
      m,
      E,
      B
    );
    if (Vs(m) && (Q.ctx.renderer = U), rm(Q, !1, W), Q.asyncDep) {
      if (B && B.registerDep(
        Q,
        H,
        W,
        G
      ), !m.el) {
        const K = Q.subTree = Pe(Tt);
        P(null, K, y, w), m.placeholder = K.el;
      }
    } else
      H(
        Q,
        m,
        y,
        w,
        B,
        G,
        W
      );
  }, M = (m, y, w) => {
    const E = y.component = m.component;
    if (Gp(m, y, w))
      if (E.asyncDep && !E.asyncResolved) {
        y.el = m.el, y.placeholder = m.placeholder, x(E, y, w);
        return;
      } else
        E.next = y, E.update();
    else
      y.el = m.el, y.placeholder = m.placeholder, E.vnode = y;
  }, H = (m, y, w, E, B, G, W) => {
    const Q = () => {
      if (m.isMounted) {
        let { next: ne, bu: ce, u: ye, parent: Re, vnode: Fe } = m;
        {
          const ot = xc(m);
          if (ot) {
            ne && (ne.el = Fe.el, x(m, ne, W)), ot.asyncDep.then(() => {
              ct(() => {
                m.isUnmounted || V();
              }, B);
            });
            return;
          }
        }
        let Ee = ne, Ve;
        Nn(m, !1), ne ? (ne.el = Fe.el, x(m, ne, W)) : ne = Fe, ce && Co(ce), (Ve = ne.props && ne.props.onVnodeBeforeUpdate) && Lt(Ve, Re, ne, Fe), Nn(m, !0);
        const We = Fl(m), It = m.subTree;
        m.subTree = We, g(
          It,
          We,
          // parent may have changed if it's in a teleport
          d(It.el),
          // anchor may have changed if it's in a fragment
          k(It),
          m,
          B,
          G
        ), ne.el = We.el, Ee === null && Lp(m, We.el), ye && ct(ye, B), (Ve = ne.props && ne.props.onVnodeUpdated) && ct(
          () => Lt(Ve, Re, ne, Fe),
          B
        );
      } else {
        let ne;
        const { el: ce, props: ye } = y, { bm: Re, m: Fe, parent: Ee, root: Ve, type: We } = m, It = mr(y);
        Nn(m, !1), Re && Co(Re), !It && (ne = ye && ye.onVnodeBeforeMount) && Lt(ne, Ee, y), Nn(m, !0);
        {
          Ve.ce && Ve.ce._hasShadowRoot() && Ve.ce._injectChildStyle(
            We,
            m.parent ? m.parent.type : void 0
          );
          const ot = m.subTree = Fl(m);
          g(
            null,
            ot,
            w,
            E,
            m,
            B,
            G
          ), y.el = ot.el;
        }
        if (Fe && ct(Fe, B), !It && (ne = ye && ye.onVnodeMounted)) {
          const ot = y;
          ct(
            () => Lt(ne, Ee, ot),
            B
          );
        }
        (y.shapeFlag & 256 || Ee && mr(Ee.vnode) && Ee.vnode.shapeFlag & 256) && m.a && ct(m.a, B), m.isMounted = !0, y = w = E = null;
      }
    };
    m.scope.on();
    const K = m.effect = new wu(Q);
    m.scope.off();
    const V = m.update = K.run.bind(K), se = m.job = K.runIfDirty.bind(K);
    se.i = m, se.id = m.uid, K.scheduler = () => Hs(se), Nn(m, !0), V();
  }, x = (m, y, w) => {
    y.component = m;
    const E = m.vnode.props;
    m.vnode = y, m.next = null, Vp(m, y.props, E, w), Wp(m, y.children, w), Xt(), Wu(m), Kt();
  }, q = (m, y, w, E, B, G, W, Q, K = !1) => {
    const V = m && m.children, se = m ? m.shapeFlag : 0, ne = y.children, { patchFlag: ce, shapeFlag: ye } = y;
    if (ce > 0) {
      if (ce & 128) {
        J(
          V,
          ne,
          w,
          E,
          B,
          G,
          W,
          Q,
          K
        );
        return;
      } else if (ce & 256) {
        pe(
          V,
          ne,
          w,
          E,
          B,
          G,
          W,
          Q,
          K
        );
        return;
      }
    }
    ye & 8 ? (se & 16 && fe(V, B, G), ne !== V && c(w, ne)) : se & 16 ? ye & 16 ? J(
      V,
      ne,
      w,
      E,
      B,
      G,
      W,
      Q,
      K
    ) : fe(V, B, G, !0) : (se & 8 && c(w, ""), ye & 16 && A(
      ne,
      w,
      E,
      B,
      G,
      W,
      Q,
      K
    ));
  }, pe = (m, y, w, E, B, G, W, Q, K) => {
    m = m || Vn, y = y || Vn;
    const V = m.length, se = y.length, ne = Math.min(V, se);
    let ce;
    for (ce = 0; ce < ne; ce++) {
      const ye = y[ce] = K ? un(y[ce]) : jt(y[ce]);
      g(
        m[ce],
        ye,
        w,
        null,
        B,
        G,
        W,
        Q,
        K
      );
    }
    V > se ? fe(
      m,
      B,
      G,
      !0,
      !1,
      ne
    ) : A(
      y,
      w,
      E,
      B,
      G,
      W,
      Q,
      K,
      ne
    );
  }, J = (m, y, w, E, B, G, W, Q, K) => {
    let V = 0;
    const se = y.length;
    let ne = m.length - 1, ce = se - 1;
    for (; V <= ne && V <= ce; ) {
      const ye = m[V], Re = y[V] = K ? un(y[V]) : jt(y[V]);
      if (Er(ye, Re))
        g(
          ye,
          Re,
          w,
          null,
          B,
          G,
          W,
          Q,
          K
        );
      else
        break;
      V++;
    }
    for (; V <= ne && V <= ce; ) {
      const ye = m[ne], Re = y[ce] = K ? un(y[ce]) : jt(y[ce]);
      if (Er(ye, Re))
        g(
          ye,
          Re,
          w,
          null,
          B,
          G,
          W,
          Q,
          K
        );
      else
        break;
      ne--, ce--;
    }
    if (V > ne) {
      if (V <= ce) {
        const ye = ce + 1, Re = ye < se ? y[ye].el : E;
        for (; V <= ce; )
          g(
            null,
            y[V] = K ? un(y[V]) : jt(y[V]),
            w,
            Re,
            B,
            G,
            W,
            Q,
            K
          ), V++;
      }
    } else if (V > ce)
      for (; V <= ne; )
        de(m[V], B, G, !0), V++;
    else {
      const ye = V, Re = V, Fe = /* @__PURE__ */ new Map();
      for (V = Re; V <= ce; V++) {
        const st = y[V] = K ? un(y[V]) : jt(y[V]);
        st.key != null && Fe.set(st.key, V);
      }
      let Ee, Ve = 0;
      const We = ce - Re + 1;
      let It = !1, ot = 0;
      const nn = new Array(We);
      for (V = 0; V < We; V++) nn[V] = 0;
      for (V = ye; V <= ne; V++) {
        const st = m[V];
        if (Ve >= We) {
          de(st, B, G, !0);
          continue;
        }
        let _t;
        if (st.key != null)
          _t = Fe.get(st.key);
        else
          for (Ee = Re; Ee <= ce; Ee++)
            if (nn[Ee - Re] === 0 && Er(st, y[Ee])) {
              _t = Ee;
              break;
            }
        _t === void 0 ? de(st, B, G, !0) : (nn[_t - Re] = V + 1, _t >= ot ? ot = _t : It = !0, g(
          st,
          y[_t],
          w,
          null,
          B,
          G,
          W,
          Q,
          K
        ), Ve++);
      }
      const Cr = It ? Zp(nn) : Vn;
      for (Ee = Cr.length - 1, V = We - 1; V >= 0; V--) {
        const st = Re + V, _t = y[st], rr = y[st + 1], ir = st + 1 < se ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          rr.el || hs(rr)
        ) : E;
        nn[V] === 0 ? g(
          null,
          _t,
          w,
          ir,
          B,
          G,
          W,
          Q,
          K
        ) : It && (Ee < 0 || V !== Cr[Ee] ? Se(_t, w, ir, 2) : Ee--);
      }
    }
  }, Se = (m, y, w, E, B = null) => {
    const { el: G, type: W, transition: Q, children: K, shapeFlag: V } = m;
    if (V & 6) {
      Se(m.component.subTree, y, w, E);
      return;
    }
    if (V & 128) {
      m.suspense.move(y, w, E);
      return;
    }
    if (V & 64) {
      W.move(m, y, w, U);
      return;
    }
    if (W === be) {
      r(G, y, w);
      for (let ne = 0; ne < K.length; ne++)
        Se(K[ne], y, w, E);
      r(m.anchor, y, w);
      return;
    }
    if (W === Bo) {
      S(m, y, w);
      return;
    }
    if (E !== 2 && V & 1 && Q)
      if (E === 0)
        Q.persisted && !G[Do] ? r(G, y, w) : (Q.beforeEnter(G), r(G, y, w), ct(() => Q.enter(G), B));
      else {
        const { leave: ne, delayLeave: ce, afterLeave: ye } = Q, Re = () => {
          m.ctx.isUnmounted ? i(G) : r(G, y, w);
        }, Fe = () => {
          const Ee = G._isLeaving || !!G[Do];
          G._isLeaving && G[Do](
            !0
            /* cancelled */
          ), Q.persisted && !Ee ? Re() : ne(G, () => {
            Re(), ye && ye();
          });
        };
        ce ? ce(G, Re, Fe) : Fe();
      }
    else
      r(G, y, w);
  }, de = (m, y, w, E = !1, B = !1) => {
    const {
      type: G,
      props: W,
      ref: Q,
      children: K,
      dynamicChildren: V,
      shapeFlag: se,
      patchFlag: ne,
      dirs: ce,
      cacheIndex: ye,
      memo: Re
    } = m;
    if ((ne === -2 || V && V.hasOnce) && (B = !1), Q != null && (Xt(), Hr(Q, null, w, m, !0), Kt()), ye != null && (!m.ctx || m.ctx === y) && (y.renderCache[ye] = void 0), se & 256) {
      y.ctx.deactivate(m);
      return;
    }
    const Fe = se & 1 && ce, Ee = !mr(m);
    let Ve;
    if (Ee && (Ve = W && W.onVnodeBeforeUnmount) && Lt(Ve, y, m), se & 6)
      ge(m.component, w, E);
    else {
      if (se & 128) {
        m.suspense.unmount(w, E);
        return;
      }
      Fe && Fn(m, null, y, "beforeUnmount"), se & 64 ? m.type.remove(
        m,
        y,
        w,
        U,
        E
      ) : V && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !V.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (G !== be || ne > 0 && ne & 64) ? fe(
        V,
        y,
        w,
        !1,
        !0
      ) : (G === be && ne & 384 || !B && se & 16) && fe(K, y, w), E && ae(m);
    }
    const We = Re != null && ye == null;
    (Ee && (Ve = W && W.onVnodeUnmounted) || Fe || We) && ct(() => {
      Ve && Lt(Ve, y, m), Fe && Fn(m, null, y, "unmounted"), We && (m.el = null);
    }, w);
  }, ae = (m) => {
    const { type: y, el: w, anchor: E, transition: B } = m, G = y === be;
    if (G && !B) {
      xe(w, E);
      return;
    }
    if (y === Bo) {
      _(m), B && !B.persisted && B.afterLeave && B.afterLeave();
      return;
    }
    const W = G ? us(m) : m, Q = () => {
      G ? d(w) && xe(w, E) : i(w), B && !B.persisted && B.afterLeave && B.afterLeave();
    };
    if (W && W.shapeFlag & 1 && B && !B.persisted) {
      const { leave: K, delayLeave: V } = B, se = W.el, ne = () => K(se, Q);
      V ? V(se, Q, ne) : ne();
    } else
      Q();
  }, xe = (m, y) => {
    let w;
    for (; m !== y; )
      w = f(m), i(m), m = w;
    i(y);
  }, ge = (m, y, w) => {
    const { bum: E, scope: B, job: G, subTree: W, um: Q, m: K, a: V } = m;
    Ul(K), Ul(V), E && Co(E), B.stop(), G ? (G.flags |= 8, de(W, m, y, w)) : m.vnode.el && W && (W.transition = m.vnode.transition, de(W, m, y, w)), Q && ct(Q, y), ct(() => {
      m.isUnmounted = !0;
    }, y);
  }, fe = (m, y, w, E = !1, B = !1, G = 0) => {
    for (let W = G; W < m.length; W++)
      de(m[W], y, w, E, B);
  }, k = (m) => {
    if (m.shapeFlag & 6)
      return k(m.component.subTree);
    if (m.shapeFlag & 128)
      return m.suspense.next();
    const y = f(m.anchor || m.el), w = y && y[Qu];
    return w ? f(w) : y;
  }, j = (m, y, w) => {
    const E = m && y._vnode ? void 0 : m && m.component ? m.component.uid : tm();
    lp(() => {
      m == null ? y._vnode && de(y._vnode, null, null, !0) : g(
        y._vnode || null,
        m,
        y,
        null,
        null,
        null,
        w
      ), y._vnode = m;
    }, E);
  }, U = {
    p: g,
    um: de,
    m: Se,
    r: ae,
    mt: me,
    mc: A,
    pc: q,
    pbc: R,
    n: k,
    o: e
  };
  return {
    render: j,
    hydrate: void 0,
    createApp: Op(j)
  };
}
function Oo({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Nn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Yp(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ws(e, t, n = !1) {
  const r = e.children, i = t.children;
  if (ve(r) && ve(i))
    for (let o = 0; o < r.length; o++) {
      const s = r[o];
      let l = i[o];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = i[o] = un(i[o]), l.el = s.el), !n && l.patchFlag !== -2 && Ws(s, l)), l.type === uo && (l.patchFlag === -1 && (l = i[o] = un(l)), l.el = s.el), l.type === Tt && !l.el && (l.el = s.el);
    }
}
function Zp(e) {
  const t = e.slice(), n = [0];
  let r, i, o, s, l;
  const a = e.length;
  for (r = 0; r < a; r++) {
    const u = e[r];
    if (u !== 0) {
      if (i = n[n.length - 1], e[i] < u) {
        t[r] = i, n.push(r);
        continue;
      }
      for (o = 0, s = n.length - 1; o < s; )
        l = o + s >> 1, e[n[l]] < u ? o = l + 1 : s = l;
      u < e[n[o]] && (o > 0 && (t[r] = n[o - 1]), n[o] = r);
    }
  }
  for (o = n.length, s = n[o - 1]; o-- > 0; )
    n[o] = s, s = t[s];
  return n;
}
function xc(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : xc(t);
}
function Ul(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function hs(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? hs(t.subTree) : null;
}
const Cc = (e) => e.__isSuspense;
function Jp(e, t) {
  t && t.pendingBranch ? ve(e) ? t.effects.push(...e) : t.effects.push(e) : sp(e);
}
const be = /* @__PURE__ */ Symbol.for("v-fgt"), uo = /* @__PURE__ */ Symbol.for("v-txt"), Tt = /* @__PURE__ */ Symbol.for("v-cmt"), Bo = /* @__PURE__ */ Symbol.for("v-stc"), dn = [];
let gt = null;
function O(e = !1) {
  dn.push(gt = e ? null : []);
}
function Xs() {
  dn.pop(), gt = dn[dn.length - 1] || null;
}
let br = 1;
function Oi(e, t = !1) {
  br += e, e < 0 && gt && t && (gt.hasOnce = !0);
}
function Ac(e) {
  return e.dynamicChildren = br > 0 ? gt || Vn : null, Xs(), br > 0 && gt && gt.push(e), e;
}
function Y(e, t, n, r, i, o) {
  return Ac(
    T(
      e,
      t,
      n,
      r,
      i,
      o,
      !0
    )
  );
}
function _e(e, t, n, r, i) {
  return Ac(
    Pe(
      e,
      t,
      n,
      r,
      i,
      !0
    )
  );
}
function Pr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Er(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Rc = ({ key: e }) => e ?? null, _i = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Le(e) || /* @__PURE__ */ ze(e) || Ie(e) ? { i: ht, r: e, k: t, f: !!n } : e : null);
function T(e, t = null, n = null, r = 0, i = null, o = e === be ? 0 : 1, s = !1, l = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Rc(t),
    ref: t && _i(t),
    scopeId: Yu,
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
    shapeFlag: o,
    patchFlag: r,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: ht
  };
  return l ? (Bi(a, n), o & 128 && e.normalize(a)) : n && (a.shapeFlag |= Le(n) ? 8 : 16), br > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  gt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && gt.push(a), a;
}
const Pe = Qp;
function Qp(e, t = null, n = null, r = 0, i = null, o = !1) {
  if ((!e || e === ac) && (e = Tt), Pr(e)) {
    const l = Kn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Bi(l, n), br > 0 && !o && gt && (l.shapeFlag & 6 ? gt[gt.indexOf(e)] = l : gt.push(l)), l.patchFlag = -2, l;
  }
  if (lm(e) && (e = e.__vccOpts), t) {
    t = co(t);
    let { class: l, style: a } = t;
    l && !Le(l) && (t.class = je(l)), Be(a) && (/* @__PURE__ */ no(a) && !ve(a) && (a = it({}, a)), t.style = kt(a));
  }
  const s = Le(e) ? 1 : Cc(e) ? 128 : so(e) ? 64 : Be(e) ? 4 : Ie(e) ? 2 : 0;
  return T(
    e,
    t,
    n,
    r,
    i,
    s,
    o,
    !0
  );
}
function co(e) {
  return e ? /* @__PURE__ */ no(e) || bc(e) ? it({}, e) : e : null;
}
function Kn(e, t, n = !1, r = !1) {
  const { props: i, ref: o, patchFlag: s, children: l, transition: a } = e, u = t ? Xe(i || {}, t) : i, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && Rc(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && o ? ve(o) ? o.concat(_i(t)) : [o, _i(t)] : _i(t)
    ) : o,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== be ? s === -1 ? 16 : s | 16 : s,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Kn(e.ssContent),
    ssFallback: e.ssFallback && Kn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && r && Ei(
    c,
    a.clone(c)
  ), c;
}
function ft(e = " ", t = 0) {
  return Pe(uo, null, e, t);
}
function Oe(e = "", t = !1) {
  return t ? (O(), _e(Tt, null, e)) : Pe(Tt, null, e);
}
function jt(e) {
  return e == null || typeof e == "boolean" ? Pe(Tt) : ve(e) ? Pe(
    be,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Pr(e) ? un(e) : Pe(uo, null, String(e));
}
function un(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Kn(e);
}
function Bi(e, t) {
  let n = 0;
  const { shapeFlag: r } = e;
  if (t == null)
    t = null;
  else if (ve(t))
    n = 16;
  else if (typeof t == "object")
    if (r & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Bi(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !bc(t) ? t._ctx = ht : i === 3 && ht && (ht.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (Ie(t)) {
    if (r & 65) {
      Bi(e, { default: t });
      return;
    }
    t = { default: t, _ctx: ht }, n = 32;
  } else
    t = String(t), r & 64 ? (n = 16, t = [ft(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Xe(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    for (const i in r)
      if (i === "class")
        t.class !== r.class && (t.class = je([t.class, r.class]));
      else if (i === "style")
        t.style = kt([t.style, r.style]);
      else if (ji(i)) {
        const o = t[i], s = r[i];
        s && o !== s && !(ve(o) && o.includes(s)) ? t[i] = o ? [].concat(o, s) : s : s == null && o == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !zi(i) && (t[i] = s);
      } else i !== "" && (t[i] = r[i]);
  }
  return t;
}
function Lt(e, t, n, r = null) {
  $t(e, t, 7, [
    n,
    r
  ]);
}
const em = pc();
let Tc = 0;
function tm() {
  return Tc;
}
function nm(e, t, n) {
  const r = e.type, i = (t ? t.appContext : e.appContext) || em, o = {
    uid: Tc++,
    vnode: e,
    type: r,
    parent: t,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new _u(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(i.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Ic(r, i),
    emitsOptions: mc(r, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ue,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: Ue,
    data: Ue,
    props: Ue,
    attrs: Ue,
    slots: Ue,
    refs: Ue,
    setupState: Ue,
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
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = Fp.bind(null, o), e.ce && e.ce(o), o;
}
let at = null;
const en = () => at || ht;
let Fi, Xr;
{
  const e = Yi(), t = (n, r) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(r), (o) => {
      i.length > 1 ? i.forEach((s) => s(o)) : i[0](o);
    };
  };
  Fi = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => at = n
  ), Xr = t(
    "__VUE_SSR_SETTERS__",
    (n) => Kr = n
  );
}
const ni = (e) => {
  const t = at;
  return Fi(e), e.scope.on(), () => {
    e.scope.off(), Fi(t);
  };
}, Gl = () => {
  at && at.scope.off(), Fi(null);
};
function kc(e) {
  return e.vnode.shapeFlag & 4;
}
let Kr = !1;
function rm(e, t = !1, n = !1) {
  t && Xr(t);
  const { props: r, children: i } = e.vnode, o = kc(e);
  Hp(e, r, o, t), zp(e, i, n || t);
  const s = o ? im(e, t) : void 0;
  return t && Xr(!1), s;
}
function im(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, wp);
  const { setup: r } = n;
  if (r) {
    Xt();
    const i = e.setupContext = r.length > 1 ? Dc(e) : null, o = ni(e), s = ti(
      r,
      e,
      0,
      [
        e.props,
        i
      ]
    ), l = hu(s);
    if (Kt(), o(), (l || e.sp) && !mr(e) && nc(e), l) {
      if (s.then(Gl, Gl), t)
        return s.then((a) => {
          Xr(!0);
          try {
            Ll(e, a, t);
          } finally {
            Xr(!1);
          }
        }).catch((a) => {
          io(a, e, 0);
        });
      e.asyncDep = s;
    } else
      Ll(e, s);
  } else
    Ec(e);
}
function Ll(e, t, n) {
  Ie(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Be(t) && (e.setupState = Vu(t)), Ec(e);
}
function Ec(e, t, n) {
  const r = e.type;
  e.render || (e.render = r.render || Wt);
  {
    const i = ni(e);
    Xt();
    try {
      Rp(e);
    } finally {
      Kt(), i();
    }
  }
}
const om = {
  get(e, t) {
    return lt(e, "get", ""), e[t];
  }
};
function Dc(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, om),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ks(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Vu(Ls(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Vr)
        return Vr[n](e);
    },
    has(t, n) {
      return n in t || n in Vr;
    }
  })) : e.proxy;
}
function sm(e, t = !0) {
  return Ie(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function lm(e) {
  return Ie(e) && "__vccOpts" in e;
}
const D = (e, t) => /* @__PURE__ */ tp(e, t, Kr);
function wt(e, t, n) {
  try {
    Oi(-1);
    const r = arguments.length;
    return r === 2 ? Be(t) && !ve(t) ? Pr(t) ? Pe(e, null, [t]) : Pe(e, t) : Pe(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && Pr(n) && (n = [n]), Pe(e, t, n));
  } finally {
    Oi(1);
  }
}
function am(e, t, n, r) {
  const i = n[r];
  if (i && um(i, e))
    return i;
  const o = t();
  return o.memo = e.slice(), o.cacheIndex = r, n[r] = o;
}
function um(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let r = 0; r < n.length; r++)
    if (Bt(n[r], t[r]))
      return !1;
  return br > 0 && gt && gt.push(e), !0;
}
const cm = "3.5.44";
/**
* @vue/runtime-dom v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let gs;
const Hl = typeof window < "u" && window.trustedTypes;
if (Hl)
  try {
    gs = /* @__PURE__ */ Hl.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Mc = gs ? (e) => gs.createHTML(e) : (e) => e, dm = "http://www.w3.org/2000/svg", fm = "http://www.w3.org/1998/Math/MathML", an = typeof document < "u" ? document : null, Vl = an && /* @__PURE__ */ an.createElement("template"), pm = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, r) => {
    const i = t === "svg" ? an.createElementNS(dm, e) : t === "mathml" ? an.createElementNS(fm, e) : n ? an.createElement(e, { is: n }) : an.createElement(e);
    return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
  },
  createText: (e) => an.createTextNode(e),
  createComment: (e) => an.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => an.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, r, i, o) {
    const s = n ? n.previousSibling : t.lastChild;
    if (i && (i === o || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === o || !(i = i.nextSibling)); )
        ;
    else {
      Vl.innerHTML = Mc(
        r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e
      );
      const l = Vl.content;
      if (r === "svg" || r === "mathml") {
        const a = l.firstChild;
        for (; a.firstChild; )
          l.appendChild(a.firstChild);
        l.removeChild(a);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      s ? s.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, mm = /* @__PURE__ */ Symbol("_vtc");
function hm(e, t, n) {
  const r = e[mm];
  r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const ql = /* @__PURE__ */ Symbol("_vod"), gm = /* @__PURE__ */ Symbol("_vsh"), ym = /* @__PURE__ */ Symbol(""), vm = /(?:^|;)\s*display\s*:/;
function bm(e, t, n) {
  const r = e.style, i = Le(n);
  let o = !1;
  if (n && !i) {
    if (t)
      if (Le(t))
        for (const s of t.split(";")) {
          const l = s.slice(0, s.indexOf(":")).trim();
          n[l] == null && Fr(r, l, "");
        }
      else
        for (const s in t)
          n[s] == null && Fr(r, s, "");
    for (const s in n) {
      s === "display" && (o = !0);
      const l = n[s];
      l != null ? Im(
        e,
        s,
        !Le(t) && t ? t[s] : void 0,
        l
      ) || Fr(r, s, l) : Fr(r, s, "");
    }
  } else if (i) {
    if (t !== n) {
      const s = r[ym];
      s && (n += ";" + s), r.cssText = n, o = vm.test(n);
    }
  } else t && e.removeAttribute("style");
  ql in e && ((!i || t !== n) && (e[ql] = o ? r.display : ""), e[gm] && (r.display = "none"));
}
const ci = /\s*!important$/;
function Fr(e, t, n) {
  if (ve(n))
    n.forEach((r) => Fr(e, t, r));
  else if (n == null && (n = ""), t.startsWith("--"))
    ci.test(n) ? e.setProperty(t, n.replace(ci, ""), "important") : e.setProperty(t, n);
  else {
    const r = Pm(e, t);
    ci.test(n) ? e.setProperty(
      Mn(r),
      n.replace(ci, ""),
      "important"
    ) : e[r] = n;
  }
}
const jl = ["Webkit", "Moz", "ms"], Fo = {};
function Pm(e, t) {
  const n = Fo[t];
  if (n)
    return n;
  let r = rt(t);
  if (r !== "filter" && r in e)
    return Fo[t] = r;
  r = Ki(r);
  for (let i = 0; i < jl.length; i++) {
    const o = jl[i] + r;
    if (o in e)
      return Fo[t] = o;
  }
  return t;
}
function Im(e, t, n, r) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Le(r) && n === r;
}
const zl = "http://www.w3.org/1999/xlink";
function Wl(e, t, n, r, i, o = Cf(t)) {
  r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(zl, t.slice(6, t.length)) : e.setAttributeNS(zl, t, n) : n == null || o && !bu(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    o ? "" : At(n) ? String(n) : n
  );
}
function Xl(e, t, n, r, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Mc(n) : n);
    return;
  }
  const o = e.tagName;
  if (t === "value" && o !== "PROGRESS" && // custom elements may use _value internally
  !o.includes("-")) {
    const l = o === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let s = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = bu(n) : n == null && l === "string" ? (n = "", s = !0) : l === "number" && (n = 0, s = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  s && e.removeAttribute(i || t);
}
function _m(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function Sm(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
const Kl = /* @__PURE__ */ Symbol("_vei");
function wm(e, t, n, r, i = null) {
  const o = e[Kl] || (e[Kl] = {}), s = o[t];
  if (r && s)
    s.value = r;
  else {
    const [l, a] = Am(t);
    if (r) {
      const u = o[t] = km(
        r,
        i
      );
      _m(e, l, u, a);
    } else s && (Sm(e, l, s, a), o[t] = void 0);
  }
}
const xm = /(Once|Passive|Capture)$/, Cm = /^on:?(?:Once|Passive|Capture)$/;
function Am(e) {
  let t, n;
  for (; (n = e.match(xm)) && !Cm.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Mn(e.slice(2)), t];
}
let No = 0;
const Rm = /* @__PURE__ */ Promise.resolve(), Tm = () => No || (Rm.then(() => No = 0), No = Date.now());
function km(e, t) {
  const n = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= n.attached)
      return;
    const i = n.value;
    if (ve(i)) {
      const o = r.stopImmediatePropagation;
      r.stopImmediatePropagation = () => {
        o.call(r), r._stopped = !0;
      };
      const s = i.slice(), l = [r];
      for (let a = 0; a < s.length && !r._stopped; a++) {
        const u = s[a];
        u && $t(
          u,
          t,
          5,
          l
        );
      }
    } else
      $t(
        i,
        t,
        5,
        [r]
      );
  };
  return n.value = e, n.attached = Tm(), n;
}
const Yl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Em = (e, t, n, r, i, o) => {
  const s = i === "svg";
  t === "class" ? hm(e, r, s) : t === "style" ? bm(e, n, r) : ji(t) ? zi(t) || wm(e, t, n, r, o) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Dm(e, t, r, s)) ? (Xl(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Wl(e, t, r, s, o, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Mm(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Le(r))) ? Xl(e, rt(t), r, o, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Wl(e, t, r, s));
};
function Dm(e, t, n, r) {
  if (r)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Yl(t) && Ie(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Yl(t) && Le(n) ? !1 : t in e;
}
function Mm(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const r = rt(t);
  return Array.isArray(n) ? n.some((i) => rt(i) === r) : Object.keys(n).some((i) => rt(i) === r);
}
const Om = ["ctrl", "shift", "alt", "meta"], Bm = {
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
  exact: (e, t) => Om.some((n) => e[`${n}Key`] && !t.includes(n))
}, gr = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), r = t.join(".");
  return n[r] || (n[r] = ((i, ...o) => {
    for (let s = 0; s < t.length; s++) {
      const l = Bm[t[s]];
      if (l && l(i, t)) return;
    }
    return e(i, ...o);
  }));
}, Fm = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Nm = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), r = t.join(".");
  return n[r] || (n[r] = ((i) => {
    if (!("key" in i))
      return;
    const o = Mn(i.key);
    if (t.some(
      (s) => s === o || Fm[s] === o
    ))
      return e(i);
  }));
}, $m = /* @__PURE__ */ it({ patchProp: Em }, pm);
let Zl;
function Um() {
  return Zl || (Zl = Xp($m));
}
const Gm = ((...e) => {
  const t = Um().createApp(...e), { mount: n } = t;
  return t.mount = (r) => {
    const i = Hm(r);
    if (!i) return;
    const o = t._component;
    !Ie(o) && !o.render && !o.template && (o.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const s = n(i, !1, Lm(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), s;
  }, t;
});
function Lm(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Hm(e) {
  return Le(e) ? document.querySelector(e) : e;
}
/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
const Vm = (
  /* istanbul ignore next */
  Symbol()
);
var Jl;
(function(e) {
  e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
})(Jl || (Jl = {}));
function qm() {
  const e = Fs(!0), t = e.run(() => /* @__PURE__ */ ee({}));
  let n = [], r = [];
  const i = Ls({
    install(o) {
      i._a = o, o.provide(Vm, i), o.config.globalProperties.$pinia = i, r.forEach((s) => n.push(s)), r = [];
    },
    use(o) {
      return this._a ? n.push(o) : r.push(o), this;
    },
    _p: n,
    // it's actually undefined here
    // @ts-expect-error
    _a: null,
    _e: e,
    _s: /* @__PURE__ */ new Map(),
    state: t
  });
  return i;
}
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
const cr = typeof document < "u";
function Oc(e) {
  return typeof e == "object" || "displayName" in e || "props" in e || "__vccOpts" in e;
}
function jm(e) {
  return e.__esModule || e[Symbol.toStringTag] === "Module" || e.default && Oc(e.default);
}
const Ge = Object.assign;
function $o(e, t) {
  const n = {};
  for (const r in t) {
    const i = t[r];
    n[r] = Ut(i) ? i.map(e) : e(i);
  }
  return n;
}
const qr = () => {
}, Ut = Array.isArray;
function Ql(e, t) {
  const n = {};
  for (const r in e) n[r] = r in t ? t[r] : e[r];
  return n;
}
const Bc = /#/g, zm = /&/g, Wm = /\//g, Xm = /=/g, Km = /\?/g, Fc = /\+/g, Ym = /%5B/g, Zm = /%5D/g, Nc = /%5E/g, Jm = /%60/g, $c = /%7B/g, Qm = /%7C/g, Uc = /%7D/g, eh = /%20/g;
function Ys(e) {
  return e == null ? "" : encodeURI("" + e).replace(Qm, "|").replace(Ym, "[").replace(Zm, "]");
}
function th(e) {
  return Ys(e).replace($c, "{").replace(Uc, "}").replace(Nc, "^");
}
function ys(e) {
  return Ys(e).replace(Fc, "%2B").replace(eh, "+").replace(Bc, "%23").replace(zm, "%26").replace(Jm, "`").replace($c, "{").replace(Uc, "}").replace(Nc, "^");
}
function nh(e) {
  return ys(e).replace(Xm, "%3D");
}
function rh(e) {
  return Ys(e).replace(Bc, "%23").replace(Km, "%3F");
}
function ih(e) {
  return rh(e).replace(Wm, "%2F");
}
function Yr(e) {
  if (e == null) return null;
  try {
    return decodeURIComponent("" + e);
  } catch {
  }
  return "" + e;
}
const oh = /\/$/, sh = (e) => e.replace(oh, "");
function Uo(e, t, n = "/") {
  let r, i = {}, o = "", s = "";
  const l = t.indexOf("#");
  let a = t.indexOf("?");
  return a = l >= 0 && a > l ? -1 : a, a >= 0 && (r = t.slice(0, a), o = t.slice(a, l > 0 ? l : t.length), i = e(o.slice(1))), l >= 0 && (r = r || t.slice(0, l), s = t.slice(l, t.length)), r = ch(r ?? t, n), {
    fullPath: r + o + s,
    path: r,
    query: i,
    hash: Yr(s)
  };
}
function lh(e, t) {
  const n = t.query ? e(t.query) : "";
  return t.path + (n && "?") + n + (t.hash || "");
}
function ah(e, t, n) {
  const r = t.matched.length - 1, i = n.matched.length - 1;
  return r > -1 && r === i && Ir(t.matched[r], n.matched[i]) && Gc(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function Ir(e, t) {
  return (e.aliasOf || e) === (t.aliasOf || t);
}
function Gc(e, t) {
  if (Object.keys(e).length !== Object.keys(t).length) return !1;
  for (var n in e) if (!uh(e[n], t[n])) return !1;
  return !0;
}
function uh(e, t) {
  return Ut(e) ? ea(e, t) : Ut(t) ? ea(t, e) : (e == null ? void 0 : e.valueOf()) === (t == null ? void 0 : t.valueOf());
}
function ea(e, t) {
  return Ut(t) ? e.length === t.length && e.every((n, r) => n === t[r]) : e.length === 1 && e[0] === t;
}
function ch(e, t) {
  if (e.startsWith("/")) return e;
  if (!e) return t;
  const n = t.split("/"), r = e.split("/"), i = r[r.length - 1];
  (i === ".." || i === ".") && r.push("");
  let o = n.length - 1, s, l;
  for (s = 0; s < r.length; s++)
    if (l = r[s], l !== ".")
      if (l === "..")
        o > 1 && o--;
      else break;
  return n.slice(0, o).join("/") + "/" + r.slice(s).join("/");
}
const vn = {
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
let vs = /* @__PURE__ */ (function(e) {
  return e.pop = "pop", e.push = "push", e;
})({}), ta = /* @__PURE__ */ (function(e) {
  return e.back = "back", e.forward = "forward", e.unknown = "", e;
})({});
const Go = "";
function dh(e) {
  if (!e) if (cr) {
    const t = document.querySelector("base");
    e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^\/]+/, "");
  } else e = "/";
  return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), sh(e);
}
const fh = /^[^#]+#/;
function ph(e, t) {
  return e.replace(fh, "#") + t;
}
function mh(e, t) {
  const n = document.documentElement.getBoundingClientRect(), r = e.getBoundingClientRect();
  return {
    behavior: t.behavior,
    left: r.left - n.left - (t.left || 0),
    top: r.top - n.top - (t.top || 0)
  };
}
const hh = () => ({
  left: window.scrollX,
  top: window.scrollY
});
function gh(e) {
  let t;
  if ("el" in e) {
    const n = e.el, r = typeof n == "string" && n.startsWith("#"), i = typeof n == "string" ? r ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
    if (!i)
      return;
    t = mh(i, e);
  } else t = e;
  "scrollBehavior" in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left != null ? t.left : window.scrollX, t.top != null ? t.top : window.scrollY);
}
function na(e, t) {
  return (history.state ? history.state.position - t : -1) + e;
}
const bs = /* @__PURE__ */ new Map();
function yh(e, t) {
  bs.set(e, t);
}
function vh(e) {
  const t = bs.get(e);
  return bs.delete(e), t;
}
function bh(e) {
  return typeof e == "string" || e && typeof e == "object";
}
function Lc(e) {
  return typeof e == "string" || typeof e == "symbol";
}
let qe = /* @__PURE__ */ (function(e) {
  return e[e.MATCHER_NOT_FOUND = 1] = "MATCHER_NOT_FOUND", e[e.NAVIGATION_GUARD_REDIRECT = 2] = "NAVIGATION_GUARD_REDIRECT", e[e.NAVIGATION_ABORTED = 4] = "NAVIGATION_ABORTED", e[e.NAVIGATION_CANCELLED = 8] = "NAVIGATION_CANCELLED", e[e.NAVIGATION_DUPLICATED = 16] = "NAVIGATION_DUPLICATED", e;
})({});
const Hc = Symbol("");
qe.MATCHER_NOT_FOUND + "", qe.NAVIGATION_GUARD_REDIRECT + "", qe.NAVIGATION_ABORTED + "", qe.NAVIGATION_CANCELLED + "", qe.NAVIGATION_DUPLICATED + "";
function _r(e, t) {
  return Ge(/* @__PURE__ */ new Error(), {
    type: e,
    [Hc]: !0
  }, t);
}
function on(e, t) {
  return e instanceof Error && Hc in e && (t == null || !!(e.type & t));
}
const Ph = [
  "params",
  "query",
  "hash"
];
function Ih(e) {
  if (typeof e == "string") return e;
  if (e.path != null) return e.path;
  const t = {};
  for (const n of Ph) n in e && (t[n] = e[n]);
  return JSON.stringify(t, null, 2);
}
function _h(e) {
  const t = {};
  if (e === "" || e === "?") return t;
  const n = (e[0] === "?" ? e.slice(1) : e).split("&");
  for (let r = 0; r < n.length; ++r) {
    const i = n[r].replace(Fc, " "), o = i.indexOf("="), s = Yr(o < 0 ? i : i.slice(0, o)), l = o < 0 ? null : Yr(i.slice(o + 1));
    if (s in t) {
      let a = t[s];
      Ut(a) || (a = t[s] = [a]), a.push(l);
    } else t[s] = l;
  }
  return t;
}
function ra(e) {
  let t = "";
  for (let n in e) {
    const r = e[n];
    if (n = nh(n), r == null) {
      r !== void 0 && (t += (t.length ? "&" : "") + n);
      continue;
    }
    (Ut(r) ? r.map((i) => i && ys(i)) : [r && ys(r)]).forEach((i) => {
      i !== void 0 && (t += (t.length ? "&" : "") + n, i != null && (t += "=" + i));
    });
  }
  return t;
}
function Sh(e) {
  const t = {};
  for (const n in e) {
    const r = e[n];
    r !== void 0 && (t[n] = Ut(r) ? r.map((i) => i == null ? null : "" + i) : r == null ? r : "" + r);
  }
  return t;
}
const wh = Symbol(""), ia = Symbol(""), fo = Symbol(""), Zs = Symbol(""), Ps = Symbol("");
function Dr() {
  let e = [];
  function t(r) {
    return e.push(r), () => {
      const i = e.indexOf(r);
      i > -1 && e.splice(i, 1);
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
function wn(e, t, n, r, i, o = (s) => s()) {
  const s = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || []);
  return () => new Promise((l, a) => {
    const u = (f) => {
      f === !1 ? a(_r(qe.NAVIGATION_ABORTED, {
        from: n,
        to: t
      })) : f instanceof Error ? a(f) : bh(f) ? a(_r(qe.NAVIGATION_GUARD_REDIRECT, {
        from: t,
        to: f
      })) : (s && r.enterCallbacks[i] === s && typeof f == "function" && s.push(f), l());
    }, c = o(() => e.call(r && r.instances[i], t, n, u));
    let d = Promise.resolve(c);
    e.length < 3 && (d = d.then(u)), d.catch((f) => a(f));
  });
}
function Lo(e, t, n, r, i = (o) => o()) {
  const o = [];
  for (const s of e)
    for (const l in s.components) {
      let a = s.components[l];
      if (!(t !== "beforeRouteEnter" && !s.instances[l]))
        if (Oc(a)) {
          const u = (a.__vccOpts || a)[t];
          u && o.push(wn(u, n, r, s, l, i));
        } else {
          let u = a();
          o.push(() => u.then((c) => {
            if (!c) throw new Error(`Couldn't resolve component "${l}" at "${s.path}"`);
            const d = jm(c) ? c.default : c;
            s.mods[l] = c, s.components[l] = d;
            const f = (d.__vccOpts || d)[t];
            return f && wn(f, n, r, s, l, i)();
          }));
        }
    }
  return o;
}
function xh(e, t) {
  const n = [], r = [], i = [], o = Math.max(t.matched.length, e.matched.length);
  for (let s = 0; s < o; s++) {
    const l = t.matched[s];
    l && (e.matched.find((u) => Ir(u, l)) ? r.push(l) : n.push(l));
    const a = e.matched[s];
    a && (t.matched.find((u) => Ir(u, a)) || i.push(a));
  }
  return [
    n,
    r,
    i
  ];
}
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
function Ch(e = "") {
  let t = [], n = [[Go, {}]], r = 0;
  e = dh(e);
  function i(l, a = {}) {
    r++, r !== n.length && n.splice(r), n.push([l, a]);
  }
  function o(l, a, { direction: u, delta: c }) {
    const d = {
      direction: u,
      delta: c,
      type: vs.pop
    };
    for (const f of t) f(l, a, d);
  }
  const s = {
    location: Go,
    state: {},
    base: e,
    createHref: ph.bind(null, e),
    replace(l, a) {
      n.splice(r--, 1), i(l, a);
    },
    push(l, a) {
      i(l, a);
    },
    listen(l) {
      return t.push(l), () => {
        const a = t.indexOf(l);
        a > -1 && t.splice(a, 1);
      };
    },
    destroy() {
      t = [], n = [[Go, {}]], r = 0;
    },
    go(l, a = !0) {
      const u = this.location, c = l < 0 ? ta.back : ta.forward;
      r = Math.max(0, Math.min(r + l, n.length - 1)), a && o(this.location, u, {
        direction: c,
        delta: l
      });
    }
  };
  return Object.defineProperty(s, "location", {
    enumerable: !0,
    get: () => n[r][0]
  }), Object.defineProperty(s, "state", {
    enumerable: !0,
    get: () => n[r][1]
  }), s;
}
let qn = /* @__PURE__ */ (function(e) {
  return e[e.Static = 0] = "Static", e[e.Param = 1] = "Param", e[e.Group = 2] = "Group", e;
})({});
var Ye = /* @__PURE__ */ (function(e) {
  return e[e.Static = 0] = "Static", e[e.Param = 1] = "Param", e[e.ParamRegExp = 2] = "ParamRegExp", e[e.ParamRegExpEnd = 3] = "ParamRegExpEnd", e[e.EscapeNext = 4] = "EscapeNext", e;
})(Ye || {});
const Ah = {
  type: qn.Static,
  value: ""
}, Rh = /[a-zA-Z0-9_]/;
function Th(e) {
  if (!e) return [[]];
  if (e === "/") return [[Ah]];
  if (!e.startsWith("/")) throw new Error(`Invalid path "${e}"`);
  function t(p) {
    throw new Error(`ERR (${n})/"${u}": ${p}`);
  }
  let n = Ye.Static, r = n;
  const i = [];
  let o;
  function s() {
    o && i.push(o), o = [];
  }
  let l = 0, a, u = "", c = "";
  function d() {
    u && (n === Ye.Static ? o.push({
      type: qn.Static,
      value: u
    }) : n === Ye.Param || n === Ye.ParamRegExp || n === Ye.ParamRegExpEnd ? (o.length > 1 && (a === "*" || a === "+") && t(`A repeatable param (${u}) must be alone in its segment. eg: '/:ids+.`), o.push({
      type: qn.Param,
      value: u,
      regexp: c,
      repeatable: a === "*" || a === "+",
      optional: a === "*" || a === "?"
    })) : t("Invalid state to consume buffer"), u = "");
  }
  function f() {
    u += a;
  }
  for (; l < e.length; ) {
    if (a = e[l++], a === "\\" && n !== Ye.ParamRegExp) {
      r = n, n = Ye.EscapeNext;
      continue;
    }
    switch (n) {
      case Ye.Static:
        a === "/" ? (u && d(), s()) : a === ":" ? (d(), n = Ye.Param) : f();
        break;
      case Ye.EscapeNext:
        f(), n = r;
        break;
      case Ye.Param:
        a === "(" ? n = Ye.ParamRegExp : Rh.test(a) ? f() : (d(), n = Ye.Static, a !== "*" && a !== "?" && a !== "+" && l--);
        break;
      case Ye.ParamRegExp:
        a === ")" ? c[c.length - 1] == "\\" ? c = c.slice(0, -1) + a : n = Ye.ParamRegExpEnd : c += a;
        break;
      case Ye.ParamRegExpEnd:
        d(), n = Ye.Static, a !== "*" && a !== "?" && a !== "+" && l--, c = "";
        break;
      default:
        t("Unknown state");
        break;
    }
  }
  return n === Ye.ParamRegExp && t(`Unfinished custom RegExp for param "${u}"`), d(), s(), i;
}
const oa = "[^/]+?", kh = {
  sensitive: !1,
  strict: !1,
  start: !0,
  end: !0
};
var dt = /* @__PURE__ */ (function(e) {
  return e[e._multiplier = 10] = "_multiplier", e[e.Root = 90] = "Root", e[e.Segment = 40] = "Segment", e[e.SubSegment = 30] = "SubSegment", e[e.Static = 40] = "Static", e[e.Dynamic = 20] = "Dynamic", e[e.BonusCustomRegExp = 10] = "BonusCustomRegExp", e[e.BonusWildcard = -50] = "BonusWildcard", e[e.BonusRepeatable = -20] = "BonusRepeatable", e[e.BonusOptional = -8] = "BonusOptional", e[e.BonusStrict = 0.7000000000000001] = "BonusStrict", e[e.BonusCaseSensitive = 0.25] = "BonusCaseSensitive", e;
})(dt || {});
const Eh = /[.+*?^${}()[\]/\\]/g;
function Dh(e, t) {
  const n = Ge({}, kh, t), r = [];
  let i = n.start ? "^" : "";
  const o = [];
  for (const u of e) {
    const c = u.length ? [] : [dt.Root];
    n.strict && !u.length && (i += "/");
    for (let d = 0; d < u.length; d++) {
      const f = u[d];
      let p = dt.Segment + (n.sensitive ? dt.BonusCaseSensitive : 0);
      if (f.type === qn.Static)
        d || (i += "/"), i += f.value.replace(Eh, "\\$&"), p += dt.Static;
      else if (f.type === qn.Param) {
        const { value: h, repeatable: g, optional: v, regexp: P } = f;
        o.push({
          name: h,
          repeatable: g,
          optional: v
        });
        const b = P || oa;
        if (b !== oa) {
          p += dt.BonusCustomRegExp;
          try {
            `${b}`;
          } catch (_) {
            throw new Error(`Invalid custom RegExp for param "${h}" (${b}): ` + _.message);
          }
        }
        let S = g ? `((?:${b})(?:/(?:${b}))*)` : `(${b})`;
        d || (S = v && u.length < 2 ? `(?:/${S})` : "/" + S), v && (S += "?"), i += S, p += dt.Dynamic, v && (p += dt.BonusOptional), g && (p += dt.BonusRepeatable), b === ".*" && (p += dt.BonusWildcard);
      }
      c.push(p);
    }
    r.push(c);
  }
  if (n.strict && n.end) {
    const u = r.length - 1;
    r[u][r[u].length - 1] += dt.BonusStrict;
  }
  n.strict || (i += "/?"), n.end ? i += "$" : n.strict && !i.endsWith("/") && (i += "(?:/|$)");
  const s = new RegExp(i, n.sensitive ? "" : "i");
  function l(u) {
    const c = u.match(s), d = {};
    if (!c) return null;
    for (let f = 1; f < c.length; f++) {
      const p = c[f] || "", h = o[f - 1];
      d[h.name] = p && h.repeatable ? p.split("/") : p;
    }
    return d;
  }
  function a(u) {
    let c = "", d = !1;
    for (const f of e) {
      (!d || !c.endsWith("/")) && (c += "/"), d = !1;
      for (const p of f) if (p.type === qn.Static) c += p.value;
      else if (p.type === qn.Param) {
        const { value: h, repeatable: g, optional: v } = p, P = h in u ? u[h] : "";
        if (Ut(P) && !g) throw new Error(`Provided param "${h}" is an array but it is not repeatable (* or + modifiers)`);
        const b = Ut(P) ? P.join("/") : P;
        if (!b) if (v)
          f.length < 2 && (c.endsWith("/") ? c = c.slice(0, -1) : d = !0);
        else throw new Error(`Missing required param "${h}"`);
        c += b;
      }
    }
    return c || "/";
  }
  return {
    re: s,
    score: r,
    keys: o,
    parse: l,
    stringify: a
  };
}
function Mh(e, t) {
  let n = 0;
  for (; n < e.length && n < t.length; ) {
    const r = t[n] - e[n];
    if (r) return r;
    n++;
  }
  return e.length < t.length ? e.length === 1 && e[0] === dt.Static + dt.Segment ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === dt.Static + dt.Segment ? 1 : -1 : 0;
}
function Vc(e, t) {
  let n = 0;
  const r = e.score, i = t.score;
  for (; n < r.length && n < i.length; ) {
    const o = Mh(r[n], i[n]);
    if (o) return o;
    n++;
  }
  if (Math.abs(i.length - r.length) === 1) {
    if (sa(r)) return 1;
    if (sa(i)) return -1;
  }
  return i.length - r.length;
}
function sa(e) {
  const t = e[e.length - 1];
  return e.length > 0 && t[t.length - 1] < 0;
}
const Oh = {
  strict: !1,
  end: !0,
  sensitive: !1
};
function Bh(e, t, n) {
  const r = Dh(Th(e.path), n), i = Ge(r, {
    record: e,
    parent: t,
    children: [],
    alias: []
  });
  return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function Fh(e, t) {
  const n = [], r = /* @__PURE__ */ new Map();
  t = Ql(Oh, t);
  function i(d) {
    return r.get(d);
  }
  function o(d, f, p) {
    const h = !p, g = aa(d);
    g.aliasOf = p && p.record;
    const v = Ql(t, d), P = [g];
    if ("alias" in d) {
      const _ = typeof d.alias == "string" ? [d.alias] : d.alias;
      for (const F of _) P.push(aa(Ge({}, g, {
        components: p ? p.record.components : g.components,
        path: F,
        aliasOf: p ? p.record : g
      })));
    }
    let b, S;
    for (const _ of P) {
      const { path: F } = _;
      if (f && F[0] !== "/") {
        const N = f.record.path, C = N[N.length - 1] === "/" ? "" : "/";
        _.path = f.record.path + (F && C + F);
      }
      if (b = Bh(_, f, v), p ? p.alias.push(b) : (S = S || b, S !== b && S.alias.push(b), h && d.name && !ua(b) && s(d.name)), qc(b) && a(b), g.children) {
        const N = g.children;
        for (let C = 0; C < N.length; C++) o(N[C], b, p && p.children[C]);
      }
      p = p || b;
    }
    return S ? () => {
      s(S);
    } : qr;
  }
  function s(d) {
    if (Lc(d)) {
      const f = r.get(d);
      f && (r.delete(d), n.splice(n.indexOf(f), 1), f.children.forEach(s), f.alias.forEach(s));
    } else {
      const f = n.indexOf(d);
      f > -1 && (n.splice(f, 1), d.record.name && r.delete(d.record.name), d.children.forEach(s), d.alias.forEach(s));
    }
  }
  function l() {
    return n;
  }
  function a(d) {
    const f = Uh(d, n);
    n.splice(f, 0, d), d.record.name && !ua(d) && r.set(d.record.name, d);
  }
  function u(d, f) {
    let p, h = {}, g, v;
    if ("name" in d && d.name) {
      if (p = r.get(d.name), !p) throw _r(qe.MATCHER_NOT_FOUND, { location: d });
      v = p.record.name, h = Ge(la(f.params, p.keys.filter((S) => !S.optional).concat(p.parent ? p.parent.keys.filter((S) => S.optional) : []).map((S) => S.name)), d.params && la(d.params, p.keys.map((S) => S.name))), g = p.stringify(h);
    } else if (d.path != null)
      g = d.path, p = n.find((S) => S.re.test(g)), p && (h = p.parse(g), v = p.record.name);
    else {
      if (p = f.name ? r.get(f.name) : n.find((S) => S.re.test(f.path)), !p) throw _r(qe.MATCHER_NOT_FOUND, {
        location: d,
        currentLocation: f
      });
      v = p.record.name, h = Ge({}, f.params, d.params), g = p.stringify(h);
    }
    const P = [];
    let b = p;
    for (; b; )
      P.unshift(b.record), b = b.parent;
    return {
      name: v,
      path: g,
      params: h,
      matched: P,
      meta: $h(P)
    };
  }
  e.forEach((d) => o(d));
  function c() {
    n.length = 0, r.clear();
  }
  return {
    addRoute: o,
    resolve: u,
    removeRoute: s,
    clearRoutes: c,
    getRoutes: l,
    getRecordMatcher: i
  };
}
function la(e, t) {
  const n = {};
  for (const r of t) r in e && (n[r] = e[r]);
  return n;
}
function aa(e) {
  const t = {
    path: e.path,
    redirect: e.redirect,
    name: e.name,
    meta: e.meta || {},
    aliasOf: e.aliasOf,
    beforeEnter: e.beforeEnter,
    props: Nh(e),
    children: e.children || [],
    instances: {},
    leaveGuards: /* @__PURE__ */ new Set(),
    updateGuards: /* @__PURE__ */ new Set(),
    enterCallbacks: {},
    components: "components" in e ? e.components || null : e.component && { default: e.component }
  };
  return Object.defineProperty(t, "mods", { value: {} }), t;
}
function Nh(e) {
  const t = {}, n = e.props || !1;
  if ("component" in e) t.default = n;
  else for (const r in e.components) t[r] = typeof n == "object" ? n[r] : n;
  return t;
}
function ua(e) {
  for (; e; ) {
    if (e.record.aliasOf) return !0;
    e = e.parent;
  }
  return !1;
}
function $h(e) {
  return e.reduce((t, n) => Ge(t, n.meta), {});
}
function Uh(e, t) {
  let n = 0, r = t.length;
  for (; n !== r; ) {
    const o = n + r >> 1;
    Vc(e, t[o]) < 0 ? r = o : n = o + 1;
  }
  const i = Gh(e);
  return i && (r = t.lastIndexOf(i, r - 1)), r;
}
function Gh(e) {
  let t = e;
  for (; t = t.parent; ) if (qc(t) && Vc(e, t) === 0) return t;
}
function qc({ record: e }) {
  return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
function ca(e) {
  const t = Ct(fo), n = Ct(Zs), r = D(() => {
    const a = I(e.to);
    return t.resolve(a);
  }), i = D(() => {
    const { matched: a } = r.value, { length: u } = a, c = a[u - 1], d = n.matched;
    if (!c || !d.length) return -1;
    const f = d.findIndex(Ir.bind(null, c));
    if (f > -1) return f;
    const p = da(a[u - 2]);
    return u > 1 && da(c) === p && d[d.length - 1].path !== p ? d.findIndex(Ir.bind(null, a[u - 2])) : f;
  }), o = D(() => i.value > -1 && qh(n.params, r.value.params)), s = D(() => i.value > -1 && i.value === n.matched.length - 1 && Gc(n.params, r.value.params));
  function l(a = {}) {
    if (Vh(a)) {
      const u = t[I(e.replace) ? "replace" : "push"](I(e.to)).catch(qr);
      return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => u), u;
    }
    return Promise.resolve();
  }
  return {
    route: r,
    href: D(() => r.value.href),
    isActive: o,
    isExactActive: s,
    navigate: l
  };
}
function Lh(e) {
  return e.length === 1 ? e[0] : e;
}
const Hh = /* @__PURE__ */ Ce({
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
  useLink: ca,
  setup(e, { slots: t }) {
    const n = /* @__PURE__ */ Et(ca(e)), { options: r } = Ct(fo), i = D(() => ({
      [fa(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
      [fa(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
    }));
    return () => {
      const o = t.default && Lh(t.default(n));
      return e.custom ? o : wt("a", {
        "aria-current": n.isExactActive ? e.ariaCurrentValue : null,
        href: n.href,
        onClick: n.navigate,
        class: i.value
      }, o);
    };
  }
}), Is = Hh;
function Vh(e) {
  if (!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) && !e.defaultPrevented && !(e.button !== void 0 && e.button !== 0)) {
    if (e.currentTarget && e.currentTarget.getAttribute) {
      const t = e.currentTarget.getAttribute("target");
      if (/\b_blank\b/i.test(t)) return;
    }
    return e.preventDefault && e.preventDefault(), !0;
  }
}
function qh(e, t) {
  for (const n in t) {
    const r = t[n], i = e[n];
    if (typeof r == "string") {
      if (r !== i) return !1;
    } else if (!Ut(i) || i.length !== r.length || r.some((o, s) => o.valueOf() !== i[s].valueOf())) return !1;
  }
  return !0;
}
function da(e) {
  return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
const fa = (e, t, n) => e ?? t ?? n, jh = /* @__PURE__ */ Ce({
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
    const r = Ct(Ps), i = D(() => e.route || r.value), o = Ct(ia, 0), s = D(() => {
      let u = I(o);
      const { matched: c } = i.value;
      let d;
      for (; (d = c[u]) && !d.components; ) u++;
      return u;
    }), l = D(() => i.value.matched[s.value]);
    pr(ia, D(() => s.value + 1)), pr(wh, l), pr(Ps, i);
    const a = /* @__PURE__ */ ee();
    return Ae(() => [
      a.value,
      l.value,
      e.name
    ], ([u, c, d], [f, p, h]) => {
      c && (c.instances[d] = u, p && p !== c && u && u === f && (c.leaveGuards.size || (c.leaveGuards = p.leaveGuards), c.updateGuards.size || (c.updateGuards = p.updateGuards))), u && c && (!p || !Ir(c, p) || !f) && (c.enterCallbacks[d] || []).forEach((g) => g(u));
    }, { flush: "post" }), () => {
      const u = i.value, c = e.name, d = l.value, f = d && d.components[c];
      if (!f) return pa(n.default, {
        Component: f,
        route: u
      });
      const p = d.props[c], h = p ? p === !0 ? u.params : typeof p == "function" ? p(u) : p : null, v = wt(f, Ge({}, h, t, {
        onVnodeUnmounted: (P) => {
          P.component.isUnmounted && (d.instances[c] = null);
        },
        ref: a
      }));
      return pa(n.default, {
        Component: v,
        route: u
      }) || v;
    };
  }
});
function pa(e, t) {
  if (!e) return null;
  const n = e(t);
  return n.length === 1 ? n[0] : n;
}
const zh = jh;
function Wh(e) {
  const t = Fh(e.routes, e), n = e.parseQuery || _h, r = e.stringifyQuery || ra, i = e.history, o = Dr(), s = Dr(), l = Dr(), a = /* @__PURE__ */ ro(vn);
  let u = vn;
  cr && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
  const c = $o.bind(null, (k) => "" + k), d = $o.bind(null, ih), f = $o.bind(null, Yr);
  function p(k, j) {
    let U, ie;
    return Lc(k) ? (U = t.getRecordMatcher(k), ie = j) : ie = k, t.addRoute(ie, U);
  }
  function h(k) {
    const j = t.getRecordMatcher(k);
    j && t.removeRoute(j);
  }
  function g() {
    return t.getRoutes().map((k) => k.record);
  }
  function v(k) {
    return !!t.getRecordMatcher(k);
  }
  function P(k, j) {
    if (j = Ge({}, j || a.value), typeof k == "string") {
      const E = Uo(n, k, j.path), B = t.resolve({ path: E.path }, j), G = i.createHref(E.fullPath);
      return Ge(E, B, {
        params: f(B.params),
        hash: Yr(E.hash),
        redirectedFrom: void 0,
        href: G
      });
    }
    let U;
    if (k.path != null)
      U = Ge({}, k, { path: Uo(n, k.path, j.path).path });
    else {
      const E = Ge({}, k.params);
      for (const B in E) E[B] == null && delete E[B];
      U = Ge({}, k, { params: d(E) }), j.params = d(j.params);
    }
    const ie = t.resolve(U, j), m = k.hash || "";
    ie.params = c(f(ie.params));
    const y = lh(r, Ge({}, k, {
      hash: th(m),
      path: ie.path
    })), w = i.createHref(y);
    return Ge({
      fullPath: y,
      hash: m,
      query: r === ra ? Sh(k.query) : k.query || {}
    }, ie, {
      redirectedFrom: void 0,
      href: w
    });
  }
  function b(k) {
    return typeof k == "string" ? Uo(n, k, a.value.path) : Ge({}, k);
  }
  function S(k, j) {
    if (u !== k) return _r(qe.NAVIGATION_CANCELLED, {
      from: j,
      to: k
    });
  }
  function _(k) {
    return C(k);
  }
  function F(k) {
    return _(Ge(b(k), { replace: !0 }));
  }
  function N(k, j) {
    const U = k.matched[k.matched.length - 1];
    if (U && U.redirect) {
      const { redirect: ie } = U;
      let m = typeof ie == "function" ? ie(k, j) : ie;
      return typeof m == "string" && (m = m.includes("?") || m.includes("#") ? m = b(m) : { path: m }, m.params = {}), Ge({
        query: k.query,
        hash: k.hash,
        params: m.path != null ? {} : k.params
      }, m);
    }
  }
  function C(k, j) {
    const U = u = P(k), ie = a.value, m = k.state, y = k.force, w = k.replace === !0, E = N(U, ie);
    if (E) return C(Ge(b(E), {
      state: typeof E == "object" ? Ge({}, m, E.state) : m,
      force: y,
      replace: w
    }), j || U);
    const B = U;
    B.redirectedFrom = j;
    let G;
    return !y && ah(r, ie, U) && (G = _r(qe.NAVIGATION_DUPLICATED, {
      to: B,
      from: ie
    }), Se(ie, ie, !0, !1)), (G ? Promise.resolve(G) : R(B, ie)).catch((W) => on(W) ? on(W, qe.NAVIGATION_GUARD_REDIRECT) ? W : J(W) : q(W, B, ie)).then((W) => {
      if (W) {
        if (on(W, qe.NAVIGATION_GUARD_REDIRECT))
          return C(Ge({ replace: w }, b(W.to), {
            state: typeof W.to == "object" ? Ge({}, m, W.to.state) : m,
            force: y
          }), j || B);
      } else W = Z(B, ie, !0, w, m);
      return L(B, ie, W), W;
    });
  }
  function A(k, j) {
    const U = S(k, j);
    return U ? Promise.reject(U) : Promise.resolve();
  }
  function z(k) {
    const j = xe.values().next().value;
    return j && typeof j.runWithContext == "function" ? j.runWithContext(k) : k();
  }
  function R(k, j) {
    let U;
    const [ie, m, y] = xh(k, j);
    U = Lo(ie.reverse(), "beforeRouteLeave", k, j);
    for (const E of ie) E.leaveGuards.forEach((B) => {
      U.push(wn(B, k, j));
    });
    const w = A.bind(null, k, j);
    return U.push(w), fe(U).then(() => {
      U = [];
      for (const E of o.list()) U.push(wn(E, k, j));
      return U.push(w), fe(U);
    }).then(() => {
      U = Lo(m, "beforeRouteUpdate", k, j);
      for (const E of m) E.updateGuards.forEach((B) => {
        U.push(wn(B, k, j));
      });
      return U.push(w), fe(U);
    }).then(() => {
      U = [];
      for (const E of y) if (E.beforeEnter) if (Ut(E.beforeEnter)) for (const B of E.beforeEnter) U.push(wn(B, k, j));
      else U.push(wn(E.beforeEnter, k, j));
      return U.push(w), fe(U);
    }).then(() => (k.matched.forEach((E) => E.enterCallbacks = {}), U = Lo(y, "beforeRouteEnter", k, j, z), U.push(w), fe(U))).then(() => {
      U = [];
      for (const E of s.list()) U.push(wn(E, k, j));
      return U.push(w), fe(U);
    }).catch((E) => on(E, qe.NAVIGATION_CANCELLED) ? E : Promise.reject(E));
  }
  function L(k, j, U) {
    l.list().forEach((ie) => z(() => ie(k, j, U)));
  }
  function Z(k, j, U, ie, m) {
    const y = S(k, j);
    if (y) return y;
    const w = j === vn, E = cr ? history.state : {};
    U && (ie || w ? i.replace(k.fullPath, Ge({ scroll: w && E && E.scroll }, m)) : i.push(k.fullPath, m)), a.value = k, Se(k, j, U, w), J();
  }
  let te;
  function me() {
    te || (te = i.listen((k, j, U) => {
      if (!ge.listening) return;
      const ie = P(k), m = N(ie, ge.currentRoute.value);
      if (m) {
        C(Ge(m, {
          replace: !0,
          force: !0
        }), ie).catch(qr);
        return;
      }
      u = ie;
      const y = a.value;
      cr && yh(na(y.fullPath, U.delta), hh()), R(ie, y).catch((w) => on(w, qe.NAVIGATION_ABORTED | qe.NAVIGATION_CANCELLED) ? w : on(w, qe.NAVIGATION_GUARD_REDIRECT) ? (C(Ge(b(w.to), { force: !0 }), ie).then((E) => {
        on(E, qe.NAVIGATION_ABORTED | qe.NAVIGATION_DUPLICATED) && !U.delta && U.type === vs.pop && i.go(-1, !1);
      }).catch(qr), Promise.reject()) : (U.delta && i.go(-U.delta, !1), q(w, ie, y))).then((w) => {
        w = w || Z(ie, y, !1), w && (U.delta && !on(w, qe.NAVIGATION_CANCELLED) ? i.go(-U.delta, !1) : U.type === vs.pop && on(w, qe.NAVIGATION_ABORTED | qe.NAVIGATION_DUPLICATED) && i.go(-1, !1)), L(ie, y, w);
      }).catch(qr);
    }));
  }
  let M = Dr(), H = Dr(), x;
  function q(k, j, U) {
    J(k);
    const ie = H.list();
    return ie.length ? ie.forEach((m) => m(k, j, U)) : console.error(k), Promise.reject(k);
  }
  function pe() {
    return x && a.value !== vn ? Promise.resolve() : new Promise((k, j) => {
      M.add([k, j]);
    });
  }
  function J(k) {
    return x || (x = !k, me(), M.list().forEach(([j, U]) => k ? U(k) : j()), M.reset()), k;
  }
  function Se(k, j, U, ie) {
    const { scrollBehavior: m } = e;
    if (!cr || !m) return Promise.resolve();
    const y = !U && vh(na(k.fullPath, 0)) || (ie || !U) && history.state && history.state.scroll || null;
    return mt().then(() => m(k, j, y)).then((w) => w && gh(w)).catch((w) => q(w, k, j));
  }
  const de = (k) => i.go(k);
  let ae;
  const xe = /* @__PURE__ */ new Set(), ge = {
    currentRoute: a,
    listening: !0,
    addRoute: p,
    removeRoute: h,
    clearRoutes: t.clearRoutes,
    hasRoute: v,
    getRoutes: g,
    resolve: P,
    options: e,
    push: _,
    replace: F,
    go: de,
    back: () => de(-1),
    forward: () => de(1),
    beforeEach: o.add,
    beforeResolve: s.add,
    afterEach: l.add,
    onError: H.add,
    isReady: pe,
    install(k) {
      k.component("RouterLink", Is), k.component("RouterView", zh), k.config.globalProperties.$router = ge, Object.defineProperty(k.config.globalProperties, "$route", {
        enumerable: !0,
        get: () => I(a)
      }), cr && !ae && a.value === vn && (ae = !0, _(i.location).catch((ie) => {
      }));
      const j = {};
      for (const ie in vn) Object.defineProperty(j, ie, {
        get: () => a.value[ie],
        enumerable: !0
      });
      k.provide(fo, ge), k.provide(Zs, /* @__PURE__ */ Lu(j)), k.provide(Ps, a);
      const U = k.unmount;
      xe.add(k), k.unmount = function() {
        xe.delete(k), xe.size < 1 && (u = vn, te && te(), te = null, a.value = vn, ae = !1, x = !1), U();
      };
    }
  };
  function fe(k) {
    return k.reduce((j, U) => j.then(() => z(U)), Promise.resolve());
  }
  return ge;
}
function jc() {
  return Ct(fo);
}
function Xh(e) {
  return Ct(Zs);
}
const Kh = 150, Yh = 400;
let nt, tt, Si = "", zc = 0, Wc = -1 / 0;
function Zh() {
  const e = tt.getBoundingClientRect(), t = nt.getBoundingClientRect(), n = 8, r = e.top - t.height - n < 4, i = Math.min(Math.max(4, e.left + e.width / 2 - t.width / 2), innerWidth - t.width - 4);
  nt.style.left = `${i}px`, nt.style.top = `${r ? e.bottom + n : e.top - t.height - n}px`, nt.style.transformOrigin = `${e.left + e.width / 2 - i}px ${r ? "top" : "bottom"}`;
}
function xn() {
  clearTimeout(zc), tt && Si && !tt.hasAttribute("title") && tt.setAttribute("title", Si), tt = null, Si = "", nt != null && nt.matches(":popover-open") && (Wc = performance.now(), nt.hidePopover());
}
function ma(e) {
  var r;
  if (e === tt) return;
  xn();
  const t = (r = e.getAttribute("title")) == null ? void 0 : r.trim();
  if (!t) return;
  tt = e, Si = e.getAttribute("title"), e.removeAttribute("title");
  const n = performance.now() - Wc < Yh;
  zc = setTimeout(() => {
    if (!(tt != null && tt.isConnected)) return xn();
    nt.textContent = t, tt.querySelector("[data-tip-label]") && Jh(t), nt.toggleAttribute("data-instant", n), nt.showPopover(), Zh();
  }, n ? 0 : Kh);
}
function Jh(e) {
  const t = document.createElement("b");
  t.textContent = e;
  const n = document.createElement("dl");
  for (const r of tt.querySelectorAll("[data-tip-label]")) {
    const i = document.createElement("i");
    i.style.background = getComputedStyle(r).backgroundColor;
    const o = document.createElement("dt");
    o.append(i, r.dataset.tipLabel);
    const s = document.createElement("dd");
    s.textContent = r.dataset.tipValue, n.append(o, s);
  }
  nt.replaceChildren(t, n);
}
const ha = (e) => e instanceof Element ? e.closest("[title]") : null, ga = (e) => e && !e.closest(".p3d");
function Qh() {
  typeof document > "u" || !HTMLElement.prototype.showPopover || (nt = document.createElement("div"), nt.className = "app-tip", nt.setAttribute("popover", "manual"), nt.setAttribute("role", "tooltip"), document.body.append(nt), document.addEventListener("mouseover", (e) => {
    const t = ha(e.target);
    ga(t) ? ma(t) : tt && !tt.contains(e.target) && xn();
  }), document.addEventListener("focusin", (e) => {
    const t = ha(e.target);
    ga(t) && e.target.matches(":focus-visible") && ma(t);
  }), document.addEventListener("mouseout", (e) => {
    tt && !tt.contains(e.relatedTarget) && xn();
  }), document.addEventListener("focusout", xn), document.addEventListener("pointerdown", (e) => {
    tt && e.pointerType === "mouse" && xn();
  }), document.addEventListener("keydown", (e) => {
    e.key === "Escape" && xn();
  }), addEventListener("scroll", xn, !0));
}
const e1 = { 2: "²", 3: "³" }, t1 = { 2: "₂", 3: "₃" }, Js = (e) => String(e ?? "").replace(/\u00b5/g, "μ").replace(new RegExp("(?<![A-Za-z0-9_-])(Nm|mm|cm|m)([23])(?![A-Za-z0-9_-])", "g"), (t, n, r) => n + e1[r]).replace(new RegExp("(?<=\\/)s2(?![A-Za-z0-9_-])", "g"), "s²").replace(new RegExp("(?<![A-Za-z0-9_-])(mm)?(H2S|H2O|H2|CO2|SO2|O2|N2|NH3)(?![A-Za-z0-9_-])", "g"), (t, n = "", r) => n + r.replace(/[23]/, (i) => t1[i])).replace(new RegExp("(?<![A-Za-z0-9_-])T2(?==)", "g"), "T²").replace(new RegExp("(?<![A-Za-z_-])um(?![A-Za-z0-9_-])", "g"), "μm").replace(new RegExp("(?<![A-Za-z])(?:DEG C|deg C|degC)(?![A-Za-z])", "g"), "°C");
function ya(e) {
  return typeof e == "string" ? `'${e}'` : new r1().serialize(e);
}
const n1 = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", di = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[n1.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function Ho(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let r = 0;
  for (let i = 0; i < n; i++) {
    const o = e.charCodeAt(i), s = t.charCodeAt(i);
    if (o === s) continue;
    const l = o < 128 && di[o] ? di[o] : o + 128, a = s < 128 && di[s] ? di[s] : s + 128;
    if (l !== a) return l < a ? -1 : 1;
    r === 0 && (r = o > s ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : r;
}
const r1 = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      Pl(this, t, /* @__PURE__ */ new Map());
    }
    compare(r, i) {
      const o = typeof r, s = typeof i;
      return o === "string" && s === "string" ? Ho(r, i) : o === "number" && s === "number" ? r - i : Ho(this.serialize(r, !0), this.serialize(i, !0));
    }
    serialize(r, i) {
      if (r === null) return "null";
      switch (typeof r) {
        case "string":
          return i ? r : `'${r}'`;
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
      const i = Object.prototype.toString.call(r);
      if (i !== "[object Object]") return this.serializeBuiltInType(i.length < 10 ? `unknown:${i}` : i.slice(8, -1), r);
      const o = r.constructor, s = o === Object || o === void 0 ? "" : o.name;
      if (s !== "" && globalThis[s] === o) return this.serializeBuiltInType(s, r);
      if ("toJSON" in r && typeof r.toJSON == "function") {
        const u = r.toJSON();
        return s + (u !== null && typeof u == "object" ? this.$object(u) : `(${this.serialize(u)})`);
      }
      const l = Object.keys(r).sort(Ho);
      let a = `${s}{`;
      for (let u = 0; u < l.length; u++) {
        const c = l[u];
        a += `${c}:${this.serialize(r[c])}`, u < l.length - 1 && (a += ",");
      }
      return a + "}";
    }
    serializeBuiltInType(r, i) {
      const o = this["$" + r];
      if (o) return o.call(this, i);
      if (typeof i.entries == "function") return this.serializeObjectEntries(r, i.entries());
      throw new Error(`Cannot serialize ${r}`);
    }
    serializeObjectEntries(r, i) {
      const o = Array.from(i).sort((l, a) => this.compare(l[0], a[0]));
      let s = `${r}{`;
      for (let l = 0; l < o.length; l++) {
        const [a, u] = o[l];
        s += `${this.serialize(a, !0)}:${this.serialize(u)}`, l < o.length - 1 && (s += ",");
      }
      return s + "}";
    }
    $object(r) {
      let i = Tr(this, t).get(r);
      return i === void 0 && (Tr(this, t).set(r, `#${Tr(this, t).size}`), i = this.serializeObject(r), Tr(this, t).set(r, i)), i;
    }
    $function(r) {
      const i = Function.prototype.toString.call(r);
      return i.slice(-15) === "[native code] }" ? `${r.name || ""}()[native]` : `${r.name}(${r.length})${i.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(r) {
      let i = "[";
      for (let o = 0; o < r.length; o++)
        i += this.serialize(r[o]), o < r.length - 1 && (i += ",");
      return i + "]";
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
      return `Set${this.$Array(Array.from(r).sort((i, o) => this.compare(i, o)))}`;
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
function i1(e, t) {
  return e === t || ya(e) === ya(t);
}
function va(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
function tn(e, t) {
  const n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
  return [(s) => {
    const l = Ct(r, s);
    if (l || l === null) return l;
    throw new Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (s) => (pr(r, s), s)];
}
function St() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function Qs(e, t, n) {
  const r = n.originalEvent.target, i = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i);
}
function ba(e) {
  return e == null;
}
function Sr(e, t) {
  return Ns() ? (Su(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function o1() {
  const e = /* @__PURE__ */ new Set(), t = (o) => {
    e.delete(o);
  };
  return {
    on: (o) => {
      e.add(o);
      const s = () => t(o);
      return Sr(s), { off: s };
    },
    off: t,
    trigger: (...o) => Promise.all(Array.from(e).map((s) => s(...o))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function s1(e) {
  let t = !1, n;
  const r = Fs(!0);
  return ((...i) => (t || (n = r.run(() => e(...i)), t = !0), n));
}
const Gt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const l1 = (e) => typeof e < "u", a1 = Object.prototype.toString, u1 = (e) => a1.call(e) === "[object Object]", Pa = /* @__PURE__ */ c1();
function c1() {
  var e, t, n;
  return Gt && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Vo(e) {
  return Array.isArray(e) ? e : [e];
}
function d1(e) {
  return en();
}
// @__NO_SIDE_EFFECTS__
function f1(e) {
  if (!Gt) return e;
  let t = 0, n, r;
  const i = () => {
    t -= 1, r && t <= 0 && (r.stop(), n = void 0, r = void 0);
  };
  return ((...o) => (t += 1, r || (r = Fs(!0), n = r.run(() => e(...o))), Sr(i), n));
}
function p1(e) {
  return /* @__PURE__ */ Et(/* @__PURE__ */ ze(e) ? new Proxy({}, {
    get(t, n, r) {
      return I(Reflect.get(e.value, n, r));
    },
    set(t, n, r) {
      return /* @__PURE__ */ ze(e.value[n]) && !/* @__PURE__ */ ze(r) ? e.value[n].value = r : e.value[n] = r, !0;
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
function m1(e) {
  return p1(D(e));
}
function h1(e, ...t) {
  const n = t.flat(), r = n[0];
  return m1(() => Object.fromEntries(typeof r == "function" ? Object.entries(/* @__PURE__ */ Wn(e)).filter(([i, o]) => !r(He(o), i)) : Object.entries(/* @__PURE__ */ Wn(e)).filter((i) => !n.includes(i[0]))));
}
function Xc(e, t = 1e4) {
  return Yf((n, r) => {
    let i = He(e), o;
    const s = () => setTimeout(() => {
      i = He(e), r();
    }, He(t));
    return Sr(() => {
      clearTimeout(o);
    }), {
      get() {
        return n(), i;
      },
      set(l) {
        i = l, r(), clearTimeout(o), o = s();
      }
    };
  });
}
function g1(e, t) {
  d1() && Xn(e, t);
}
function Kc(e, t, n = {}) {
  const { immediate: r = !0, immediateCallback: i = !1 } = n, o = /* @__PURE__ */ ro(!1);
  let s;
  function l() {
    s && (clearTimeout(s), s = void 0);
  }
  function a() {
    o.value = !1, l();
  }
  function u(...c) {
    i && e(), l(), o.value = !0, s = setTimeout(() => {
      o.value = !1, s = void 0, e(...c);
    }, He(t));
  }
  return r && (o.value = !0, Gt && u()), Sr(a), {
    isPending: /* @__PURE__ */ Gn(o),
    start: u,
    stop: a
  };
}
function y1(e, t, n) {
  return Ae(e, t, {
    ...n,
    immediate: !0
  });
}
const po = Gt ? window : void 0;
function Zt(e) {
  var t;
  const n = He(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function Zr(...e) {
  const t = (r, i, o, s) => (r.addEventListener(i, o, s), () => r.removeEventListener(i, o, s)), n = D(() => {
    const r = Vo(He(e[0])).filter((i) => i != null);
    return r.every((i) => typeof i != "string") ? r : void 0;
  });
  return y1(() => {
    var r, i;
    return [
      (r = (i = n.value) === null || i === void 0 ? void 0 : i.map((o) => Zt(o))) !== null && r !== void 0 ? r : [po].filter((o) => o != null),
      Vo(He(n.value ? e[1] : e[0])),
      Vo(I(n.value ? e[2] : e[1])),
      He(n.value ? e[3] : e[2])
    ];
  }, ([r, i, o, s], l, a) => {
    if (!(r != null && r.length) || !(i != null && i.length) || !(o != null && o.length)) return;
    const u = u1(s) ? { ...s } : s, c = r.flatMap((d) => i.flatMap((f) => o.map((p) => t(d, f, p, u))));
    a(() => {
      c.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function Yc() {
  const e = /* @__PURE__ */ ro(!1), t = en();
  return t && Rt(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function v1(e) {
  const t = /* @__PURE__ */ Yc();
  return D(() => (t.value, !!e()));
}
function b1(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function P1(...e) {
  let t, n, r = {};
  e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: i = po, eventName: o = "keydown", passive: s = !1, dedupe: l = !1 } = r, a = b1(t);
  return Zr(i, o, (c) => {
    c.repeat && He(l) || a(c) && n(c);
  }, s);
}
function I1(e) {
  return JSON.parse(JSON.stringify(e));
}
function _1(e, t, n = {}) {
  const { window: r = po, ...i } = n;
  let o;
  const s = /* @__PURE__ */ v1(() => r && "ResizeObserver" in r), l = () => {
    o && (o.disconnect(), o = void 0);
  }, a = Ae(D(() => {
    const c = He(e);
    return Array.isArray(c) ? c.map((d) => Zt(d)) : [Zt(c)];
  }), (c) => {
    if (l(), s.value && r) {
      o = new ResizeObserver(t);
      for (const d of c) d && o.observe(d, i);
    }
  }, {
    immediate: !0,
    flush: "post"
  }), u = () => {
    l(), a();
  };
  return Sr(u), {
    isSupported: s,
    stop: u
  };
}
// @__NO_SIDE_EFFECTS__
function _s(e, t, n, r = {}) {
  var i, o;
  const { clone: s = !1, passive: l = !1, eventName: a, deep: u = !1, defaultValue: c, shouldEmit: d } = r, f = en(), p = n || (f == null ? void 0 : f.emit) || (f == null || (i = f.$emit) === null || i === void 0 ? void 0 : i.bind(f)) || (f == null || (o = f.proxy) === null || o === void 0 || (o = o.$emit) === null || o === void 0 ? void 0 : o.bind(f == null ? void 0 : f.proxy));
  let h = a;
  t || (t = "modelValue"), h = h || `update:${t.toString()}`;
  const g = (b) => s ? typeof s == "function" ? s(b) : I1(b) : b, v = () => l1(e[t]) ? g(e[t]) : c, P = (b) => {
    d ? d(b) && p(h, b) : p(h, b);
  };
  if (l) {
    const b = /* @__PURE__ */ ee(v());
    let S = !1;
    return Ae(() => e[t], (_) => {
      S || (S = !0, b.value = g(_), mt(() => S = !1));
    }), Ae(b, (_) => {
      !S && (_ !== e[t] || u) && P(_);
    }, { deep: u }), b;
  } else return D({
    get() {
      return v();
    },
    set(b) {
      P(b);
    }
  });
}
function el(e) {
  return e ? e.flatMap((t) => t.type === be ? el(t.children) : [t]) : [];
}
const [ri] = /* @__PURE__ */ tn("ConfigProvider"), Ni = /* @__PURE__ */ new WeakMap();
function Zc(e, t) {
  let n = Ni.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, Ni.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function Jc(e, t) {
  const n = Ni.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (Ni.delete(e), e.body.style.pointerEvents = n.original);
}
function qo(e) {
  if (e === null || typeof e != "object")
    return !1;
  const t = Object.getPrototypeOf(e);
  return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0;
}
function Ss(e, t, n = ".", r) {
  if (!qo(t))
    return Ss(e, {}, n, r);
  const i = { ...t };
  for (const o of Object.keys(e)) {
    if (o === "__proto__" || o === "constructor")
      continue;
    const s = e[o];
    s != null && (r && r(i, o, s, n) || (Array.isArray(s) && Array.isArray(i[o]) ? i[o] = [...s, ...i[o]] : qo(s) && qo(i[o]) ? i[o] = Ss(
      s,
      i[o],
      (n ? `${n}.` : "") + o.toString(),
      r
    ) : i[o] = s));
  }
  return i;
}
function S1(e) {
  return (...t) => (
    // eslint-disable-next-line unicorn/no-array-reduce
    t.reduce((n, r) => Ss(n, r, "", e), {})
  );
}
const Qc = S1(), Ia = Symbol("useBodyScrollLock"), w1 = /* @__PURE__ */ f1(() => {
  const e = /* @__PURE__ */ ee(/* @__PURE__ */ new Map()), t = /* @__PURE__ */ ee(), n = D(() => {
    for (const s of e.value.values()) if (s) return !0;
    return !1;
  }), r = ri({ scrollBody: /* @__PURE__ */ ee(!0) });
  let i = null;
  const o = () => {
    document.body.style.paddingRight = "", document.body.style.marginRight = "", Jc(document, Ia), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", Pa && (i == null || i()), t.value = void 0;
  };
  return Ae(n, (s, l) => {
    var d;
    if (!Gt) return;
    if (!s) {
      l && o();
      return;
    }
    t.value === void 0 && (t.value = document.body.style.overflow);
    const a = window.innerWidth - document.documentElement.clientWidth, u = {
      padding: a,
      margin: 0
    }, c = (d = r.scrollBody) != null && d.value ? typeof r.scrollBody.value == "object" ? Qc({
      padding: r.scrollBody.value.padding === !0 ? a : r.scrollBody.value.padding,
      margin: r.scrollBody.value.margin === !0 ? a : r.scrollBody.value.margin
    }, u) : u : {
      padding: 0,
      margin: 0
    };
    a > 0 && (document.body.style.paddingRight = typeof c.padding == "number" ? `${c.padding}px` : String(c.padding), document.body.style.marginRight = typeof c.margin == "number" ? `${c.margin}px` : String(c.margin), document.documentElement.style.setProperty("--scrollbar-width", `${a}px`), document.body.style.overflow = "hidden"), Pa && (i = Zr(document, "touchmove", (f) => C1(f), { passive: !1 })), mt(() => {
      n.value && (Zc(document, Ia), document.body.style.overflow = "hidden");
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function x1(e) {
  const t = Math.random().toString(36).substring(2, 7), n = w1();
  n.value.set(t, e ?? !1);
  const r = D({
    get: () => n.value.get(t) ?? !1,
    set: (i) => n.value.set(t, i)
  });
  return g1(() => {
    n.value.delete(t);
  }), r;
}
function ed(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : ed(n);
  }
}
function C1(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && ed(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
function td(e) {
  const t = ri({ dir: /* @__PURE__ */ ee("ltr") });
  return D(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function A1(e) {
  const t = en(), n = t == null ? void 0 : t.type.emits, r = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((i) => {
    r[Ur(rt(i))] = (...o) => e(i, ...o);
  }), r;
}
let jo = 0;
function R1() {
  Pt((e) => {
    if (!Gt) return;
    const t = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", t[0] ?? _a()), document.body.insertAdjacentElement("beforeend", t[1] ?? _a()), jo++, e(() => {
      jo === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((n) => n.remove()), jo--;
    });
  });
}
function _a() {
  const e = document.createElement("span");
  return e.setAttribute("data-reka-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
function T1(e) {
  return D(() => {
    var t;
    return He(e) ? !!((t = Zt(e)) != null && t.closest("form")) : !0;
  });
}
function Qe() {
  const e = en(), t = /* @__PURE__ */ ee(), n = D(() => r());
  sc(() => {
    n.value !== r() && Wf(t);
  });
  function r() {
    return t.value && "$el" in t.value && ["#text", "#comment"].includes(t.value.$el.nodeName) ? t.value.$el.nextElementSibling : Zt(t);
  }
  const i = Object.assign({}, e.exposed), o = {};
  for (const l in e.props) Object.defineProperty(o, l, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[l]
  });
  if (Object.keys(i).length > 0) for (const l in i) Object.defineProperty(o, l, {
    enumerable: !0,
    configurable: !0,
    get: () => i[l]
  });
  Object.defineProperty(o, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => e.vnode.el
  }), e.exposed = o;
  function s(l) {
    if (t.value = l, !!l && (Object.defineProperty(o, "$el", {
      enumerable: !0,
      configurable: !0,
      get: () => l instanceof Element ? l : l.$el
    }), !(l instanceof Element) && !Object.hasOwn(l, "$el"))) {
      const a = l.$.exposed, u = Object.assign({}, o);
      for (const c in a) Object.defineProperty(u, c, {
        enumerable: !0,
        configurable: !0,
        get: () => a[c]
      });
      e.exposed = u;
    }
  }
  return {
    forwardRef: s,
    currentRef: t,
    currentElement: n
  };
}
function mo(e) {
  const t = en(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((i, o) => {
    const s = (t == null ? void 0 : t.type.props[o]).default;
    return s !== void 0 && (i[o] = s), i;
  }, {}), r = /* @__PURE__ */ Qf(e);
  return D(() => {
    const i = {}, o = (t == null ? void 0 : t.vnode.props) ?? {};
    return Object.keys(o).forEach((s) => {
      i[rt(s)] = o[s];
    }), Object.keys({
      ...n,
      ...i
    }).reduce((s, l) => (r.value[l] !== void 0 && (s[l] = r.value[l]), s), {});
  });
}
function nd(e, t) {
  const n = mo(e), r = t ? A1(t) : {};
  return D(() => ({
    ...n.value,
    ...r
  }));
}
function k1(e, t) {
  const n = Xc(!1, 300);
  Sr(() => {
    n.value = !1;
  });
  const r = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ o1();
  function o() {
    r.value = null, n.value = !1;
  }
  function s(l, a) {
    if (!a) return;
    const u = l.currentTarget, c = {
      x: l.clientX,
      y: l.clientY
    }, d = E1(c, u.getBoundingClientRect()), f = D1(c, d, 1), p = M1(a.getBoundingClientRect()), h = B1([...f, ...p]);
    r.value = h, n.value = !0;
  }
  return Pt((l) => {
    if (e.value && t.value) {
      const a = e.value, u = t.value, c = (f) => s(f, u), d = (f) => s(f, a);
      a.addEventListener("pointerleave", c), u.addEventListener("pointerleave", d), l(() => {
        a.removeEventListener("pointerleave", c), u.removeEventListener("pointerleave", d);
      });
    }
  }), Pt((l) => {
    var a;
    if (r.value) {
      const u = (d) => {
        var P, b;
        if (!r.value || !(d.target instanceof Element)) return;
        const f = d.target, p = {
          x: d.clientX,
          y: d.clientY
        }, h = ((P = e.value) == null ? void 0 : P.contains(f)) || ((b = t.value) == null ? void 0 : b.contains(f)), g = !O1(p, r.value), v = !!f.closest("[data-grace-area-trigger]");
        h ? o() : (g || v) && (o(), i.trigger());
      }, c = (a = e.value) == null ? void 0 : a.ownerDocument;
      c == null || c.addEventListener("pointermove", u), l(() => c == null ? void 0 : c.removeEventListener("pointermove", u));
    }
  }), {
    isPointerInTransit: n,
    onPointerExit: i.on
  };
}
function E1(e, t) {
  const n = Math.abs(t.top - e.y), r = Math.abs(t.bottom - e.y), i = Math.abs(t.right - e.x), o = Math.abs(t.left - e.x);
  switch (Math.min(n, r, i, o)) {
    case o:
      return "left";
    case i:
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
function M1(e) {
  const { top: t, right: n, bottom: r, left: i } = e;
  return [
    {
      x: i,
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
      x: i,
      y: r
    }
  ];
}
function O1(e, t) {
  const { x: n, y: r } = e;
  let i = !1;
  for (let o = 0, s = t.length - 1; o < t.length; s = o++) {
    const l = t[o].x, a = t[o].y, u = t[s].x, c = t[s].y;
    a > r != c > r && n < (u - l) * (r - a) / (c - a) + l && (i = !i);
  }
  return i;
}
function B1(e) {
  const t = e.slice();
  return t.sort((n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0), F1(t);
}
function F1(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let r = 0; r < e.length; r++) {
    const i = e[r];
    for (; t.length >= 2; ) {
      const o = t.at(-1), s = t[t.length - 2];
      if ((o.x - s.x) * (i.y - s.y) >= (o.y - s.y) * (i.x - s.x)) t.pop();
      else break;
    }
    t.push(i);
  }
  t.pop();
  const n = [];
  for (let r = e.length - 1; r >= 0; r--) {
    const i = e[r];
    for (; n.length >= 2; ) {
      const o = n.at(-1), s = n[n.length - 2];
      if ((o.x - s.x) * (i.y - s.y) >= (o.y - s.y) * (i.x - s.x)) n.pop();
      else break;
    }
    n.push(i);
  }
  return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n);
}
var N1 = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, sr = /* @__PURE__ */ new WeakMap(), fi = /* @__PURE__ */ new WeakMap(), pi = {}, zo = 0, rd = function(e) {
  return e && (e.host || rd(e.parentNode));
}, $1 = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var r = rd(n);
    return r && e.contains(r) ? r : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, U1 = function(e, t, n, r) {
  var i = $1(t, Array.isArray(e) ? e : [e]);
  pi[n] || (pi[n] = /* @__PURE__ */ new WeakMap());
  var o = pi[n], s = [], l = /* @__PURE__ */ new Set(), a = new Set(i), u = function(d) {
    !d || l.has(d) || (l.add(d), u(d.parentNode));
  };
  i.forEach(u);
  var c = function(d) {
    !d || a.has(d) || Array.prototype.forEach.call(d.children, function(f) {
      if (l.has(f))
        c(f);
      else
        try {
          var p = f.getAttribute(r), h = p !== null && p !== "false", g = (sr.get(f) || 0) + 1, v = (o.get(f) || 0) + 1;
          sr.set(f, g), o.set(f, v), s.push(f), g === 1 && h && fi.set(f, !0), v === 1 && f.setAttribute(n, "true"), h || f.setAttribute(r, "true");
        } catch (P) {
          console.error("aria-hidden: cannot operate on ", f, P);
        }
    });
  };
  return c(t), l.clear(), zo++, function() {
    s.forEach(function(d) {
      var f = sr.get(d) - 1, p = o.get(d) - 1;
      sr.set(d, f), o.set(d, p), f || (fi.has(d) || d.removeAttribute(r), fi.delete(d)), p || d.removeAttribute(n);
    }), zo--, zo || (sr = /* @__PURE__ */ new WeakMap(), sr = /* @__PURE__ */ new WeakMap(), fi = /* @__PURE__ */ new WeakMap(), pi = {});
  };
}, G1 = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var r = Array.from(Array.isArray(e) ? e : [e]), i = N1(e);
  return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), U1(r, i, n, "aria-hidden")) : function() {
    return null;
  };
};
function L1(e) {
  let t;
  Ae(() => Zt(e), (n) => {
    let r = !1;
    try {
      r = !!(n != null && n.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    n && !r ? t = G1(n) : t && t();
  }), Qn(() => {
    t && t();
  });
}
function tl(e, t = "reka") {
  let n;
  const r = ri({ useId: void 0 });
  return r.useId ? n = r.useId() : n = Ii == null ? void 0 : Ii(), t ? `${t}-${n}` : n;
}
function H1(e) {
  const t = /* @__PURE__ */ ee(), n = D(() => {
    var o;
    return ((o = t.value) == null ? void 0 : o.width) ?? 0;
  }), r = D(() => {
    var o;
    return ((o = t.value) == null ? void 0 : o.height) ?? 0;
  });
  let i;
  return Rt(() => {
    const o = Zt(e);
    o ? (t.value = {
      width: o.offsetWidth,
      height: o.offsetHeight
    }, i = new ResizeObserver((s) => {
      if (!Array.isArray(s) || !s.length) return;
      const l = s[0];
      let a, u;
      if ("borderBoxSize" in l) {
        const c = l.borderBoxSize, d = Array.isArray(c) ? c[0] : c;
        a = d.inlineSize, u = d.blockSize;
      } else
        a = o.offsetWidth, u = o.offsetHeight;
      t.value = {
        width: a,
        height: u
      };
    }), i.observe(o, { box: "border-box" })) : t.value = void 0;
  }), Qn(() => {
    i == null || i.disconnect(), i = void 0;
  }), {
    width: n,
    height: r
  };
}
function V1(e, t) {
  const n = /* @__PURE__ */ ee(e);
  function r(o) {
    return t[n.value][o] ?? n.value;
  }
  return {
    state: n,
    dispatch: (o) => {
      n.value = r(o);
    }
  };
}
function id(e) {
  const t = Xc("", 1e3);
  return {
    search: t,
    handleTypeaheadSearch: (i, o) => {
      t.value = t.value + i;
      {
        const s = St(), l = o.map((f) => {
          var p, h;
          return {
            ...f,
            textValue: ((p = f.value) == null ? void 0 : p.textValue) ?? ((h = f.ref.textContent) == null ? void 0 : h.trim()) ?? ""
          };
        }), a = l.find((f) => f.ref === s), u = l.map((f) => f.textValue), c = q1(u, t.value, a == null ? void 0 : a.textValue), d = l.find((f) => f.textValue === c);
        return d && d.ref.focus(), d == null ? void 0 : d.ref;
      }
    },
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function od(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
function q1(e, t, n) {
  const i = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, o = n ? e.indexOf(n) : -1;
  let s = od(e, Math.max(o, 0));
  i.length === 1 && (s = s.filter((u) => u !== n));
  const a = s.find((u) => u.toLowerCase().startsWith(i.toLowerCase()));
  return a !== n ? a : void 0;
}
function j1(e, t) {
  var v;
  const n = /* @__PURE__ */ ee({}), r = /* @__PURE__ */ ee("none"), i = /* @__PURE__ */ ee(e), o = e.value ? "mounted" : "unmounted";
  let s;
  const l = ((v = t.value) == null ? void 0 : v.ownerDocument.defaultView) ?? po, { state: a, dispatch: u } = V1(o, {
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
    var b;
    if (Gt) {
      const S = new CustomEvent(P, {
        bubbles: !1,
        cancelable: !1
      });
      (b = t.value) == null || b.dispatchEvent(S);
    }
  };
  Ae(e, async (P, b) => {
    var _;
    const S = b !== P;
    if (await mt(), S) {
      const F = r.value, N = mi(t.value);
      P ? (u("MOUNT"), c("enter"), N === "none" && c("after-enter")) : N === "none" || N === "undefined" || ((_ = n.value) == null ? void 0 : _.display) === "none" ? (u("UNMOUNT"), c("leave"), c("after-leave")) : b && F !== N ? (u("ANIMATION_OUT"), c("leave")) : (u("UNMOUNT"), c("after-leave"));
    }
  }, { immediate: !0 });
  const d = (P) => {
    if (P.target !== t.value) return;
    const b = mi(t.value), S = b.includes(CSS.escape(P.animationName)), _ = a.value === "mounted" ? "enter" : "leave";
    if (S && (c(`after-${_}`), u("ANIMATION_END"), !i.value)) {
      const F = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", s = l == null ? void 0 : l.setTimeout(() => {
        var N;
        ((N = t.value) == null ? void 0 : N.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = F);
      });
    }
    b === "none" && u("ANIMATION_END");
  }, f = (P) => {
    P.target === t.value && (r.value = mi(t.value));
  }, p = Ae(t, (P, b) => {
    P ? (n.value = getComputedStyle(P), P.addEventListener("animationstart", f), P.addEventListener("animationcancel", d), P.addEventListener("animationend", d)) : (u("ANIMATION_END"), s !== void 0 && (l == null || l.clearTimeout(s)), b == null || b.removeEventListener("animationstart", f), b == null || b.removeEventListener("animationcancel", d), b == null || b.removeEventListener("animationend", d));
  }, { immediate: !0 }), h = Ae(a, () => {
    const P = mi(t.value);
    r.value = a.value === "mounted" ? P : "none";
  });
  return Qn(() => {
    p(), h(), t.value && (t.value.removeEventListener("animationstart", f), t.value.removeEventListener("animationcancel", d), t.value.removeEventListener("animationend", d)), s !== void 0 && (l == null || l.clearTimeout(s));
  }), { isPresent: D(() => ["mounted", "unmountSuspended"].includes(a.value)) };
}
function mi(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var nl = /* @__PURE__ */ Ce({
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
    const { present: r, forceMount: i } = /* @__PURE__ */ Wn(e), o = /* @__PURE__ */ ee(), { isPresent: s } = j1(r, o);
    n({ present: s });
    let l = t.default({ present: s.value });
    l = el(l || []);
    const a = en();
    if (l && (l == null ? void 0 : l.length) > 1) {
      const c = (u = a == null ? void 0 : a.parent) != null && u.type.name ? `<${a.parent.type.name} />` : "component";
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
    return () => i.value || r.value || s.value ? wt(t.default({ present: s.value })[0], { ref: (c) => {
      const d = Zt(c);
      return typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? o.value = d.firstElementChild : o.value = d), d;
    } }) : null;
  }
});
const ws = /* @__PURE__ */ Ce({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup(e, { attrs: t, slots: n }) {
    return () => {
      var a;
      if (!n.default) return null;
      const r = el(n.default()), i = r.findIndex((u) => u.type !== Tt);
      if (i === -1) return r;
      const o = r[i];
      (a = o.props) == null || delete a.ref;
      const s = o.props ? Xe(t, o.props) : t, l = Kn({
        ...o,
        props: {}
      }, s);
      return r.length === 1 ? l : (r[i] = l, r);
    };
  }
}), z1 = [
  "area",
  "img",
  "input"
], yt = /* @__PURE__ */ Ce({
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
    return typeof r == "string" && z1.includes(r) ? () => wt(r, t) : r !== "template" ? () => wt(e.as, t, { default: n.default }) : () => wt(ws, t, { default: n.default });
  }
});
function Sa() {
  const e = /* @__PURE__ */ ee(), t = D(() => {
    var n, r;
    return ["#text", "#comment"].includes((n = e.value) == null ? void 0 : n.$el.nodeName) ? (r = e.value) == null ? void 0 : r.$el.nextElementSibling : Zt(e);
  });
  return {
    primitiveElement: e,
    currentElement: t
  };
}
const W1 = "dismissableLayer.pointerDownOutside", X1 = "dismissableLayer.focusOutside";
function K1(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function sd(e, t) {
  if (!K1(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), r = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]"), i = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (r === n || i.indexOf(r) < i.indexOf(n)));
}
function Y1(e, t, n = !0) {
  const r = /* @__PURE__ */ ee(!1), i = /* @__PURE__ */ ee(() => {
  });
  return Pt((o) => {
    var u;
    if (!Gt || !He(n)) return;
    const s = ((u = t == null ? void 0 : t.value) == null ? void 0 : u.ownerDocument) ?? globalThis.document, l = async (c) => {
      const d = c.target;
      if (!(!(t != null && t.value) || !d)) {
        if (sd(t.value, d)) {
          s.removeEventListener("click", i.value), r.value = !1;
          return;
        }
        if (c.target && !r.value) {
          let h = function() {
            Qs(W1, e, p);
          };
          var f = h;
          const p = { originalEvent: c };
          c.pointerType === "touch" ? (s.removeEventListener("click", i.value), i.value = h, s.addEventListener("click", i.value, { once: !0 })) : h();
        } else s.removeEventListener("click", i.value);
        r.value = !1;
      }
    }, a = window.setTimeout(() => {
      s.addEventListener("pointerdown", l);
    }, 0);
    o(() => {
      window.clearTimeout(a), s.removeEventListener("pointerdown", l), s.removeEventListener("click", i.value);
    });
  }), { onPointerDownCapture: () => {
    He(n) && (r.value = !0);
  } };
}
function Z1(e, t, n = !0) {
  const r = /* @__PURE__ */ ee(!1);
  return Pt((i) => {
    var l;
    if (!Gt || !He(n)) return;
    const o = ((l = t == null ? void 0 : t.value) == null ? void 0 : l.ownerDocument) ?? globalThis.document, s = async (a) => {
      if (!(t != null && t.value)) return;
      await mt(), await mt();
      const u = a.target;
      !t.value || !u || sd(t.value, u) || a.target && !r.value && Qs(X1, e, { originalEvent: a });
    };
    o.addEventListener("focusin", s), i(() => o.removeEventListener("focusin", s));
  }), {
    onFocusCapture: () => {
      He(n) && (r.value = !0);
    },
    onBlurCapture: () => {
      He(n) && (r.value = !1);
    }
  };
}
const bn = /* @__PURE__ */ Et({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
});
var J1 = /* @__PURE__ */ Ce({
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
    const n = e, r = t, { forwardRef: i, currentElement: o } = Qe(), s = D(() => {
      var p;
      return ((p = o.value) == null ? void 0 : p.ownerDocument) ?? globalThis.document;
    }), l = D(() => bn.layersRoot), a = D(() => o.value ? Array.from(l.value).indexOf(o.value) : -1), u = D(() => bn.layersWithOutsidePointerEventsDisabled.size > 0), c = D(() => {
      const p = Array.from(l.value), [h] = [...bn.layersWithOutsidePointerEventsDisabled].slice(-1), g = p.indexOf(h);
      return a.value >= g;
    }), d = Y1(async (p) => {
      const h = [...bn.branches].some((g) => g == null ? void 0 : g.contains(p.target));
      !n.present || !c.value || h || (r("pointerDownOutside", p), r("interactOutside", p), await mt(), p.defaultPrevented || r("dismiss"));
    }, o, () => n.present), f = Z1((p) => {
      const h = [...bn.branches].some((g) => g == null ? void 0 : g.contains(p.target));
      !n.present || h || (r("focusOutside", p), r("interactOutside", p), p.defaultPrevented || r("dismiss"));
    }, o);
    return P1("Escape", (p) => {
      !n.present || !(a.value === l.value.size - 1) || (r("escapeKeyDown", p), p.defaultPrevented || r("dismiss"));
    }, { target: () => {
      var p;
      return ((p = s.value) == null ? void 0 : p.defaultView) ?? globalThis.window;
    } }), Ae([
      o,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([p, h, g], v, P) => {
      if (!(!p || !g) && h) {
        const b = p.ownerDocument;
        Zc(b, p), bn.layersWithOutsidePointerEventsDisabled.add(p), P(() => {
          bn.layersWithOutsidePointerEventsDisabled.delete(p), Jc(b, p);
        });
      }
    }, { immediate: !0 }), Ae([o, () => n.present], ([p, h], g, v) => {
      !p || !h || (l.value.add(p), v(() => {
        l.value.delete(p);
      }));
    }, { immediate: !0 }), Pt((p) => {
      p(() => {
        o.value && (l.value.delete(o.value), bn.layersWithOutsidePointerEventsDisabled.delete(o.value));
      });
    }), (p, h) => (O(), _e(I(yt), {
      ref: I(i),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: kt({ pointerEvents: u.value ? c.value ? "auto" : "none" : void 0 }),
      onFocusCapture: I(f).onFocusCapture,
      onBlurCapture: I(f).onBlurCapture,
      onPointerdownCapture: I(d).onPointerDownCapture
    }, {
      default: ue(() => [ke(p.$slots, "default")]),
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
}), ld = J1;
const Q1 = /* @__PURE__ */ s1(() => /* @__PURE__ */ ee([]));
function eg() {
  const e = Q1();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = wa(e.value, t), e.value.unshift(t);
    },
    remove(t) {
      var n;
      e.value = wa(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function wa(e, t) {
  const n = [...e], r = n.indexOf(t);
  return r !== -1 && n.splice(r, 1), n;
}
const Wo = "focusScope.autoFocusOnMount", Xo = "focusScope.autoFocusOnUnmount", xa = {
  bubbles: !1,
  cancelable: !0
};
function tg(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function ng(e, { select: t = !1 } = {}) {
  const n = St();
  for (const r of e)
    if (ln(r, { select: t }), St() !== n) return !0;
}
function rg(e) {
  const t = ad(e), n = Ca(t, e), r = Ca(t.reverse(), e);
  return [n, r];
}
function ad(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (r) => {
    const i = r.tagName === "INPUT" && r.type === "hidden";
    return r.disabled || r.hidden || i ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t.sort((r, i) => r.tabIndex === i.tabIndex ? 0 : r.tabIndex === 0 ? 1 : i.tabIndex === 0 ? -1 : r.tabIndex - i.tabIndex);
}
function Ca(e, t) {
  for (const n of e) if (!ig(n, { upTo: t })) return n;
}
function ig(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function og(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function ln(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = St();
    e.focus({ preventScroll: !0 }), e !== n && og(e) && t && e.select();
  }
}
var sg = /* @__PURE__ */ Ce({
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
    const n = e, r = t, { currentRef: i, currentElement: o } = Qe(), s = /* @__PURE__ */ ee(null), l = eg(), a = /* @__PURE__ */ Et({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    });
    Pt((d) => {
      if (!Gt) return;
      const f = o.value;
      if (!n.trapped) return;
      const p = (f == null ? void 0 : f.ownerDocument) ?? document, h = f ? f.getRootNode() : p;
      function g(_) {
        if (a.paused || !f) return;
        const F = _.target;
        f.contains(F) ? s.value = F : ln(s.value, { select: !0 });
      }
      function v(_) {
        if (a.paused || !f) return;
        const F = _.relatedTarget;
        F !== null && (f.contains(F) || ln(s.value, { select: !0 }));
      }
      function P(_) {
        const F = s.value;
        if (F === null || !_.some((z) => z.removedNodes.length > 0)) return;
        const C = St();
        if (C && f.contains(C)) return;
        f.contains(F) || ln(f);
      }
      function b(_) {
        if (a.paused || !f) return;
        const F = _.composedPath()[0];
        tg(f, F) || ln(s.value, { select: !0 });
      }
      h.addEventListener("focusin", g), h.addEventListener("focusout", v), h !== p && p.addEventListener("focusin", b);
      const S = new MutationObserver(P);
      f && S.observe(f, {
        childList: !0,
        subtree: !0
      }), d(() => {
        h.removeEventListener("focusin", g), h.removeEventListener("focusout", v), h !== p && p.removeEventListener("focusin", b), S.disconnect();
      });
    });
    function u(d, f) {
      const p = new CustomEvent(Wo, xa), h = (g) => r("mountAutoFocus", g);
      d.addEventListener(Wo, h), d.dispatchEvent(p), d.removeEventListener(Wo, h), p.defaultPrevented || (ng(ad(d), { select: !0 }), St() === f && ln(d));
    }
    Pt(async (d) => {
      const f = o.value;
      if (await mt(), !f) return;
      n.present !== !1 && l.add(a);
      const p = St();
      !f.contains(p) && n.present !== !1 && u(f, p), d(() => {
        const g = new CustomEvent(Xo, xa), v = (P) => {
          r("unmountAutoFocus", P);
        };
        f.addEventListener(Xo, v), f.dispatchEvent(g), f.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          g.defaultPrevented || ln(p ?? document.body, { select: !0 }), f.removeEventListener(Xo, v), l.remove(a), f.removeAttribute("data-focus-scope-unmounting");
        }, 0);
      });
    }), Ae(() => n.present, async (d, f) => {
      if (!Gt) return;
      if (d === !1 && f === !0) {
        l.remove(a);
        return;
      }
      if (d !== !0 || f !== !1) return;
      l.add(a), await mt();
      const p = o.value;
      if (!p) return;
      const h = St();
      p.contains(h) || u(p, h);
    });
    function c(d) {
      if (!n.loop && !n.trapped || a.paused) return;
      const f = d.key === "Tab" && !d.altKey && !d.ctrlKey && !d.metaKey, p = St();
      if (f && p) {
        const h = d.currentTarget, [g, v] = rg(h);
        g && v ? !d.shiftKey && p === v ? (d.preventDefault(), n.loop && ln(g, { select: !0 })) : d.shiftKey && p === g && (d.preventDefault(), n.loop && ln(v, { select: !0 })) : p === h && d.preventDefault();
      }
    }
    return (d, f) => (O(), _e(I(yt), {
      ref_key: "currentRef",
      ref: i,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: c
    }, {
      default: ue(() => [ke(d.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), lg = sg;
function Aa(e) {
  const t = St();
  for (const n of e)
    if (n === t || (n.focus(), St() !== t)) return;
}
var ag = /* @__PURE__ */ Ce({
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
    const t = e, n = ri({}), r = D(() => {
      var o;
      return t.to ?? ((o = n.teleportTo) == null ? void 0 : o.value) ?? "body";
    }), i = /* @__PURE__ */ Yc();
    return (o, s) => I(i) || e.forceMount ? (O(), _e(ec, {
      key: 0,
      to: r.value,
      disabled: e.disabled,
      defer: e.defer
    }, [ke(o.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : Oe("v-if", !0);
  }
}), ud = ag;
const Ra = "data-reka-collection-item";
function wr(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, r = `${t}CollectionProvider`;
  let i;
  n ? (i = {
    collectionRef: /* @__PURE__ */ ee(),
    itemMap: /* @__PURE__ */ ee(/* @__PURE__ */ new Map())
  }, pr(r, i)) : i = Ct(r);
  const o = (d, f = !1) => {
    if (!i.collectionRef.value) return;
    const p = i.itemMap.value.get(d);
    return p && (f || p.ref.dataset.disabled !== "") ? p : void 0;
  }, s = (d = !1) => {
    const f = i.collectionRef.value;
    if (!f) return [];
    const p = Array.from(f.querySelectorAll(`[${Ra}]`)), h = new Map(p.map((P, b) => [P, b])), v = Array.from(i.itemMap.value.values()).sort((P, b) => (h.get(P.ref) ?? -1) - (h.get(b.ref) ?? -1));
    return d ? v : v.filter((P) => P.ref.dataset.disabled !== "");
  }, l = /* @__PURE__ */ Ce({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(d, { slots: f, attrs: p }) {
      const { primitiveElement: h, currentElement: g } = Sa();
      return Ae(g, () => {
        i.collectionRef.value = g.value;
      }), () => wt(ws, {
        ref: h,
        ...p
      }, f);
    }
  }), a = /* @__PURE__ */ Ce({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(d, { slots: f, attrs: p }) {
      const { primitiveElement: h, currentElement: g } = Sa();
      return Pt((v) => {
        if (g.value) {
          const P = Ls(g.value);
          i.itemMap.value.set(P, {
            ref: g.value,
            value: d.value
          }), v(() => i.itemMap.value.delete(P));
        }
      }), () => wt(ws, {
        ...p,
        [Ra]: "",
        ref: h
      }, f);
    }
  }), u = D(() => Array.from(i.itemMap.value.values())), c = D(() => i.itemMap.value.size);
  return {
    getItems: s,
    getItem: o,
    reactiveItems: u,
    itemMapSize: c,
    CollectionSlot: l,
    CollectionItem: a
  };
}
var ug = /* @__PURE__ */ Ce({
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
    return (t, n) => (O(), _e(I(yt), {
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
      default: ue(() => [ke(t.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "aria-hidden",
      "data-hidden",
      "tabindex"
    ]));
  }
}), cd = ug;
const [dd, cg] = /* @__PURE__ */ tn("PopperRoot");
var dg = /* @__PURE__ */ Ce({
  inheritAttrs: !1,
  __name: "PopperRoot",
  setup(e) {
    const t = /* @__PURE__ */ ee();
    return cg({
      anchor: t,
      onAnchorChange: (n) => t.value = n
    }), (n, r) => ke(n.$slots, "default");
  }
}), fd = dg, fg = /* @__PURE__ */ Ce({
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
    const t = e, { forwardRef: n, currentElement: r } = Qe(), i = dd();
    return Zu(() => {
      i.onAnchorChange(t.reference ?? r.value);
    }), (o, s) => (O(), _e(I(yt), {
      ref: I(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: ue(() => [ke(o.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), pd = fg;
function pg(e) {
  return e !== null;
}
function mg(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var P, b, S;
      const { placement: n, rects: r, middlewareData: i } = t, s = ((P = i.arrow) == null ? void 0 : P.centerOffset) !== 0, l = s ? 0 : e.arrowWidth, a = s ? 0 : e.arrowHeight, [u, c] = xs(n), d = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[c], f = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[c], p = (((b = i.arrow) == null ? void 0 : b.x) ?? 0) + l / 2, h = (((S = i.arrow) == null ? void 0 : S.y) ?? 0) + a / 2;
      let g = "", v = "";
      return u === "bottom" ? (g = s ? d : `${p}px`, v = `${-a}px`) : u === "top" ? (g = s ? d : `${p}px`, v = `${r.floating.height + a}px`) : u === "right" ? (g = `${-a}px`, v = s ? f : `${h}px`) : u === "left" && (g = `${r.floating.width + a}px`, v = s ? f : `${h}px`), { data: {
        x: g,
        y: v
      } };
    }
  };
}
function xs(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const hg = ["top", "right", "bottom", "left"], En = Math.min, fn = Math.max, $i = Math.round, hi = Math.floor, pn = (e) => ({
  x: e,
  y: e
}), gg = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function md(e, t, n) {
  return fn(e, En(t, n));
}
function mn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Dn(e) {
  return e.split("-")[0];
}
function xr(e) {
  return e.split("-")[1];
}
function rl(e) {
  return e === "x" ? "y" : "x";
}
function il(e) {
  return e === "y" ? "height" : "width";
}
function zt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function ol(e) {
  return rl(zt(e));
}
function yg(e, t, n) {
  n === void 0 && (n = !1);
  const r = xr(e), i = ol(e), o = il(i);
  let s = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return t.reference[o] > t.floating[o] && (s = Ui(s)), [s, Ui(s)];
}
function vg(e) {
  const t = Ui(e);
  return [Cs(e), t, Cs(t)];
}
function Cs(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const Ta = ["left", "right"], ka = ["right", "left"], bg = ["top", "bottom"], Pg = ["bottom", "top"];
function Ig(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? ka : Ta : t ? Ta : ka;
    case "left":
    case "right":
      return t ? bg : Pg;
    default:
      return [];
  }
}
function _g(e, t, n, r) {
  const i = xr(e);
  let o = Ig(Dn(e), n === "start", r);
  return i && (o = o.map((s) => s + "-" + i), t && (o = o.concat(o.map(Cs)))), o;
}
function Ui(e) {
  const t = Dn(e);
  return gg[t] + e.slice(t.length);
}
function Sg(e) {
  var t, n, r, i;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (r = e.bottom) != null ? r : 0,
    left: (i = e.left) != null ? i : 0
  };
}
function hd(e) {
  return typeof e != "number" ? Sg(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Gi(e) {
  const {
    x: t,
    y: n,
    width: r,
    height: i
  } = e;
  return {
    width: r,
    height: i,
    top: n,
    left: t,
    right: t + r,
    bottom: n + i,
    x: t,
    y: n
  };
}
function Ea(e, t, n) {
  let {
    reference: r,
    floating: i
  } = e;
  const o = zt(t), s = ol(t), l = il(s), a = Dn(t), u = o === "y", c = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[l] / 2 - i[l] / 2;
  let p;
  switch (a) {
    case "top":
      p = {
        x: c,
        y: r.y - i.height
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
        x: r.x - i.width,
        y: d
      };
      break;
    default:
      p = {
        x: r.x,
        y: r.y
      };
  }
  const h = xr(t);
  return h && (p[s] += f * (h === "end" ? 1 : -1) * (n && u ? -1 : 1)), p;
}
async function wg(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: r,
    y: i,
    platform: o,
    rects: s,
    elements: l,
    strategy: a
  } = e, {
    boundary: u = "clippingAncestors",
    rootBoundary: c = "viewport",
    elementContext: d = "floating",
    altBoundary: f = !1,
    padding: p = 0
  } = mn(t, e), h = hd(p), v = l[f ? d === "floating" ? "reference" : "floating" : d], P = Gi(await o.getClippingRect({
    element: (n = await (o.isElement == null ? void 0 : o.isElement(v))) == null || n ? v : v.contextElement || await (o.getDocumentElement == null ? void 0 : o.getDocumentElement(l.floating)),
    boundary: u,
    rootBoundary: c,
    strategy: a
  })), b = d === "floating" ? {
    x: r,
    y: i,
    width: s.floating.width,
    height: s.floating.height
  } : s.reference, S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l.floating)), _ = await (o.isElement == null ? void 0 : o.isElement(S)) && await (o.getScale == null ? void 0 : o.getScale(S)) || {
    x: 1,
    y: 1
  }, F = Gi(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: l,
    rect: b,
    offsetParent: S,
    strategy: a
  }) : b);
  return {
    top: (P.top - F.top + h.top) / _.y,
    bottom: (F.bottom - P.bottom + h.bottom) / _.y,
    left: (P.left - F.left + h.left) / _.x,
    right: (F.right - P.right + h.right) / _.x
  };
}
const xg = 50, Cg = async (e, t, n) => {
  const {
    placement: r = "bottom",
    strategy: i = "absolute",
    middleware: o = [],
    platform: s
  } = n, l = s.detectOverflow ? s : {
    ...s,
    detectOverflow: wg
  }, a = await (s.isRTL == null ? void 0 : s.isRTL(t));
  let u = await s.getElementRects({
    reference: e,
    floating: t,
    strategy: i
  }), {
    x: c,
    y: d
  } = Ea(u, r, a), f = r, p = 0;
  const h = {};
  for (let g = 0; g < o.length; g++) {
    const v = o[g];
    if (!v)
      continue;
    const {
      name: P,
      fn: b
    } = v, {
      x: S,
      y: _,
      data: F,
      reset: N
    } = await b({
      x: c,
      y: d,
      initialPlacement: r,
      placement: f,
      strategy: i,
      middlewareData: h,
      rects: u,
      platform: l,
      elements: {
        reference: e,
        floating: t
      }
    });
    c = S ?? c, d = _ ?? d, h[P] = {
      ...h[P],
      ...F
    }, N && p < xg && (p++, typeof N == "object" && (N.placement && (f = N.placement), N.rects && (u = N.rects === !0 ? await s.getElementRects({
      reference: e,
      floating: t,
      strategy: i
    }) : N.rects), {
      x: c,
      y: d
    } = Ea(u, f, a)), g = -1);
  }
  return {
    x: c,
    y: d,
    placement: f,
    strategy: i,
    middlewareData: h
  };
}, Ag = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: n,
      y: r,
      placement: i,
      rects: o,
      platform: s,
      elements: l,
      middlewareData: a
    } = t, {
      element: u,
      padding: c = 0
    } = mn(e, t) || {};
    if (u == null)
      return {};
    const d = hd(c), f = {
      x: n,
      y: r
    }, p = ol(i), h = il(p), g = await s.getDimensions(u), v = p === "y", P = v ? "top" : "left", b = v ? "bottom" : "right", S = v ? "clientHeight" : "clientWidth", _ = o.reference[h] + o.reference[p] - f[p] - o.floating[h], F = f[p] - o.reference[p], N = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(u));
    let C = N ? N[S] : 0;
    (!C || !await (s.isElement == null ? void 0 : s.isElement(N))) && (C = l.floating[S] || o.floating[h]);
    const A = _ / 2 - F / 2, z = C / 2 - g[h] / 2 - 1, R = En(d[P], z), L = En(d[b], z), Z = C - g[h] - L, te = C / 2 - g[h] / 2 + A, me = md(R, te, Z), M = !a.arrow && xr(i) != null && te !== me && o.reference[h] / 2 - (te < R ? R : L) - g[h] / 2 < 0, H = M ? te < R ? te - R : te - Z : 0;
    return {
      [p]: f[p] + H,
      data: {
        [p]: me,
        centerOffset: te - me - H,
        ...M && {
          alignmentOffset: H
        }
      },
      reset: M
    };
  }
}), Rg = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, r;
      const {
        placement: i,
        middlewareData: o,
        rects: s,
        initialPlacement: l,
        platform: a,
        elements: u
      } = t, {
        mainAxis: c = !0,
        crossAxis: d = !0,
        fallbackPlacements: f,
        fallbackStrategy: p = "bestFit",
        fallbackAxisSideDirection: h = "none",
        flipAlignment: g = !0,
        ...v
      } = mn(e, t);
      if ((n = o.arrow) != null && n.alignmentOffset)
        return {};
      const P = Dn(i), b = zt(l), S = Dn(l) === l, _ = await (a.isRTL == null ? void 0 : a.isRTL(u.floating)), F = f || (S || !g ? [Ui(l)] : vg(l)), N = h !== "none";
      !f && N && F.push(..._g(l, g, h, _));
      const C = [l, ...F], A = await a.detectOverflow(t, v), z = [];
      let R = ((r = o.flip) == null ? void 0 : r.overflows) || [];
      if (c && z.push(A[P]), d) {
        const me = yg(i, s, _);
        z.push(A[me[0]], A[me[1]]);
      }
      if (R = [...R, {
        placement: i,
        overflows: z
      }], !z.every((me) => me <= 0)) {
        var L, Z;
        const me = (((L = o.flip) == null ? void 0 : L.index) || 0) + 1, M = C[me];
        if (M && (!(d === "alignment" ? b !== zt(M) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        R.every((q) => zt(q.placement) === b ? q.overflows[0] > 0 : !0)))
          return {
            data: {
              index: me,
              overflows: R
            },
            reset: {
              placement: M
            }
          };
        let H = (Z = R.filter((x) => x.overflows[0] <= 0).sort((x, q) => x.overflows[1] - q.overflows[1])[0]) == null ? void 0 : Z.placement;
        if (!H)
          switch (p) {
            case "bestFit": {
              var te;
              const x = (te = R.filter((q) => {
                if (N) {
                  const pe = zt(q.placement);
                  return pe === b || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  pe === "y";
                }
                return !0;
              }).map((q) => [q.placement, q.overflows.filter((pe) => pe > 0).reduce((pe, J) => pe + J, 0)]).sort((q, pe) => q[1] - pe[1])[0]) == null ? void 0 : te[0];
              x && (H = x);
              break;
            }
            case "initialPlacement":
              H = l;
              break;
          }
        if (i !== H)
          return {
            reset: {
              placement: H
            }
          };
      }
      return {};
    }
  };
};
function Da(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Ma(e) {
  return hg.some((t) => e[t] >= 0);
}
const Tg = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: r
      } = t, {
        strategy: i = "referenceHidden",
        ...o
      } = mn(e, t);
      switch (i) {
        case "referenceHidden": {
          const s = await r.detectOverflow(t, {
            ...o,
            elementContext: "reference"
          }), l = Da(s, n.reference);
          return {
            data: {
              referenceHiddenOffsets: l,
              referenceHidden: Ma(l)
            }
          };
        }
        case "escaped": {
          const s = await r.detectOverflow(t, {
            ...o,
            altBoundary: !0
          }), l = Da(s, n.floating);
          return {
            data: {
              escapedOffsets: l,
              escaped: Ma(l)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, gd = /* @__PURE__ */ new Set(["left", "top"]);
async function kg(e, t) {
  const {
    placement: n,
    platform: r,
    elements: i
  } = e, o = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), s = Dn(n), l = xr(n), a = zt(n) === "y", u = gd.has(s) ? -1 : 1, c = o && a ? -1 : 1, d = mn(t, e);
  let {
    mainAxis: f,
    crossAxis: p,
    alignmentAxis: h
  } = typeof d == "number" ? {
    mainAxis: d,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: d.mainAxis || 0,
    crossAxis: d.crossAxis || 0,
    alignmentAxis: d.alignmentAxis
  };
  return l && typeof h == "number" && (p = l === "end" ? h * -1 : h), a ? {
    x: p * c,
    y: f * u
  } : {
    x: f * u,
    y: p * c
  };
}
const Eg = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, r;
      const {
        x: i,
        y: o,
        placement: s,
        middlewareData: l
      } = t, a = await kg(t, e);
      return s === ((n = l.offset) == null ? void 0 : n.placement) && (r = l.arrow) != null && r.alignmentOffset ? {} : {
        x: i + a.x,
        y: o + a.y,
        data: {
          ...a,
          placement: s
        }
      };
    }
  };
}, Dg = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: r,
        placement: i,
        platform: o
      } = t, {
        mainAxis: s = !0,
        crossAxis: l = !1,
        limiter: a = {
          fn: (b) => {
            let {
              x: S,
              y: _
            } = b;
            return {
              x: S,
              y: _
            };
          }
        },
        ...u
      } = mn(e, t), c = {
        x: n,
        y: r
      }, d = await o.detectOverflow(t, u), f = zt(i), p = rl(f);
      let h = c[p], g = c[f];
      const v = (b, S) => md(S + d[b === "y" ? "top" : "left"], S, S - d[b === "y" ? "bottom" : "right"]);
      s && (h = v(p, h)), l && (g = v(f, g));
      const P = a.fn({
        ...t,
        [p]: h,
        [f]: g
      });
      return {
        ...P,
        data: {
          x: P.x - n,
          y: P.y - r,
          enabled: {
            [p]: s,
            [f]: l
          }
        }
      };
    }
  };
}, Mg = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      var n, r;
      const {
        x: i,
        y: o,
        placement: s,
        rects: l,
        middlewareData: a
      } = t, {
        offset: u = 0,
        mainAxis: c = !0,
        crossAxis: d = !0
      } = mn(e, t), f = {
        x: i,
        y: o
      }, p = zt(s), h = rl(p);
      let g = f[h], v = f[p];
      const P = mn(u, t), b = typeof P == "number" ? {
        mainAxis: P,
        crossAxis: 0
      } : {
        mainAxis: (n = P.mainAxis) != null ? n : 0,
        crossAxis: (r = P.crossAxis) != null ? r : 0
      };
      if (c) {
        const F = h === "y" ? "height" : "width", N = l.reference[h] - l.floating[F] + b.mainAxis, C = l.reference[h] + l.reference[F] - b.mainAxis;
        g < N ? g = N : g > C && (g = C);
      }
      if (d) {
        var S, _;
        const F = h === "y" ? "width" : "height", N = gd.has(Dn(s)), C = l.reference[p] - l.floating[F] + (N && ((S = a.offset) == null ? void 0 : S[p]) || 0) + (N ? 0 : b.crossAxis), A = l.reference[p] + l.reference[F] + (N ? 0 : ((_ = a.offset) == null ? void 0 : _[p]) || 0) - (N ? b.crossAxis : 0);
        v < C ? v = C : v > A && (v = A);
      }
      return {
        [h]: g,
        [p]: v
      };
    }
  };
}, Og = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: r,
        platform: i,
        elements: o
      } = t, {
        apply: s = () => {
        },
        ...l
      } = mn(e, t), a = await i.detectOverflow(t, l), u = Dn(n), c = xr(n), d = zt(n) === "y", {
        width: f,
        height: p
      } = r.floating;
      let h, g;
      u === "top" || u === "bottom" ? (h = u, g = c === (await (i.isRTL == null ? void 0 : i.isRTL(o.floating)) ? "start" : "end") ? "left" : "right") : (g = u, h = c === "end" ? "top" : "bottom");
      const v = p - a.top - a.bottom, P = f - a.left - a.right, b = En(p - a[h], v), S = En(f - a[g], P), _ = t.middlewareData.shift, F = !_;
      let N = b, C = S;
      _ != null && _.enabled.x && (C = P), _ != null && _.enabled.y && (N = v), F && !c && (d ? C = f - 2 * fn(a.left, a.right) : N = p - 2 * fn(a.top, a.bottom)), await s({
        ...t,
        availableWidth: C,
        availableHeight: N
      });
      const A = await i.getDimensions(o.floating);
      return f !== A.width || p !== A.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function ho() {
  return typeof window < "u";
}
function er(e) {
  return sl(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function bt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function gn(e) {
  var t;
  return (t = (sl(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function sl(e) {
  return ho() ? e instanceof Node || e instanceof bt(e).Node : !1;
}
function Jt(e) {
  return ho() ? e instanceof Element || e instanceof bt(e).Element : !1;
}
function On(e) {
  return ho() ? e instanceof HTMLElement || e instanceof bt(e).HTMLElement : !1;
}
function Oa(e) {
  return !ho() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof bt(e).ShadowRoot;
}
function go(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: r,
    display: i
  } = Qt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function Bg(e) {
  return /^(table|td|th)$/.test(er(e));
}
function yo(e) {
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
const Fg = /transform|translate|scale|rotate|perspective|filter/, Ng = /paint|layout|strict|content/, $n = (e) => !!e && e !== "none";
let Ko;
function ll(e) {
  const t = Jt(e) ? Qt(e) : e;
  return $n(t.transform) || $n(t.translate) || $n(t.scale) || $n(t.rotate) || $n(t.perspective) || !al() && ($n(t.backdropFilter) || $n(t.filter)) || Fg.test(t.willChange || "") || Ng.test(t.contain || "");
}
function $g(e) {
  let t = Yn(e);
  for (; On(t) && !Jr(t); ) {
    if (ll(t))
      return t;
    if (yo(t))
      return null;
    t = Yn(t);
  }
  return null;
}
function al() {
  return Ko == null && (Ko = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Ko;
}
function Jr(e) {
  return /^(html|body|#document)$/.test(er(e));
}
function Qt(e) {
  return bt(e).getComputedStyle(e);
}
function vo(e) {
  return Jt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Yn(e) {
  if (er(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    Oa(e) && e.host || // Fallback.
    gn(e)
  );
  return Oa(t) ? t.host : t;
}
function yd(e) {
  const t = Yn(e);
  return Jr(t) ? (e.ownerDocument || e).body : On(t) && go(t) ? t : yd(t);
}
function Qr(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const i = yd(e), o = i === ((r = e.ownerDocument) == null ? void 0 : r.body), s = bt(i);
  if (o) {
    const l = As(s);
    return t.concat(s, s.visualViewport || [], go(i) ? i : [], l && n ? Qr(l) : []);
  } else
    return t.concat(i, Qr(i, [], n));
}
function As(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function vd(e) {
  const t = Qt(e);
  let n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0;
  const i = On(e), o = i ? e.offsetWidth : n, s = i ? e.offsetHeight : r, l = $i(n) !== o || $i(r) !== s;
  return l && (n = o, r = s), {
    width: n,
    height: r,
    $: l
  };
}
function ul(e) {
  return Jt(e) ? e : e.contextElement;
}
function yr(e) {
  const t = ul(e);
  if (!On(t))
    return pn(1);
  const n = t.getBoundingClientRect(), {
    width: r,
    height: i,
    $: o
  } = vd(t);
  let s = (o ? $i(n.width) : n.width) / r, l = (o ? $i(n.height) : n.height) / i;
  return (!s || !Number.isFinite(s)) && (s = 1), (!l || !Number.isFinite(l)) && (l = 1), {
    x: s,
    y: l
  };
}
const Ug = /* @__PURE__ */ pn(0);
function bd(e) {
  const t = bt(e);
  return !al() || !t.visualViewport ? Ug : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Gg(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === bt(e);
}
function Zn(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const i = e.getBoundingClientRect(), o = ul(e);
  let s = pn(1);
  t && (r ? Jt(r) && (s = yr(r)) : s = yr(e));
  const l = Gg(o, n, r) ? bd(o) : pn(0);
  let a = (i.left + l.x) / s.x, u = (i.top + l.y) / s.y, c = i.width / s.x, d = i.height / s.y;
  if (o && r) {
    const f = bt(o), p = Jt(r) ? bt(r) : r;
    let h = f, g = As(h);
    for (; g && p !== h; ) {
      const v = yr(g), P = g.getBoundingClientRect(), b = Qt(g), S = P.left + (g.clientLeft + parseFloat(b.paddingLeft)) * v.x, _ = P.top + (g.clientTop + parseFloat(b.paddingTop)) * v.y;
      a *= v.x, u *= v.y, c *= v.x, d *= v.y, a += S, u += _, h = bt(g), g = As(h);
    }
  }
  return Gi({
    width: c,
    height: d,
    x: a,
    y: u
  });
}
function bo(e, t) {
  const n = vo(e).scrollLeft;
  return t ? t.left + n : Zn(gn(e)).left + n;
}
function Pd(e, t) {
  const n = e.getBoundingClientRect(), r = n.left + t.scrollLeft - bo(e, n), i = n.top + t.scrollTop;
  return {
    x: r,
    y: i
  };
}
function Lg(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: r,
    strategy: i
  } = e;
  const o = i === "fixed", s = gn(r), l = t ? yo(t.floating) : !1;
  if (r === s || l && o)
    return n;
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = pn(1);
  const c = pn(0), d = On(r);
  if ((d || !o) && ((er(r) !== "body" || go(s)) && (a = vo(r)), d)) {
    const p = Zn(r);
    u = yr(r), c.x = p.x + r.clientLeft, c.y = p.y + r.clientTop;
  }
  const f = s && !d && !o ? Pd(s, a) : pn(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - a.scrollLeft * u.x + c.x + f.x,
    y: n.y * u.y - a.scrollTop * u.y + c.y + f.y
  };
}
function Hg(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Vg(e) {
  const t = vo(e), n = e.ownerDocument.body, r = fn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = fn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let o = -t.scrollLeft + bo(e);
  const s = -t.scrollTop;
  return Qt(n).direction === "rtl" && (o += fn(e.clientWidth, n.clientWidth) - r), {
    width: r,
    height: i,
    x: o,
    y: s
  };
}
const qg = 25;
function jg(e, t, n) {
  n === void 0 && (n = "viewport");
  const r = n === "layoutViewport", i = bt(e), o = gn(e), s = i.visualViewport;
  let l = o.clientWidth, a = o.clientHeight, u = 0, c = 0;
  if (s) {
    const f = !al() || t === "fixed";
    r ? f || (u = -s.offsetLeft, c = -s.offsetTop) : (l = s.width, a = s.height, f && (u = s.offsetLeft, c = s.offsetTop));
  }
  if (bo(o) <= 0) {
    const f = o.ownerDocument, p = f.body, h = getComputedStyle(p), g = f.compatMode === "CSS1Compat" && parseFloat(h.marginLeft) + parseFloat(h.marginRight) || 0, v = Math.abs(o.clientWidth - p.clientWidth - g), P = getComputedStyle(o).scrollbarGutter === "stable both-edges" ? v / 2 : v;
    P <= qg && (l -= P);
  }
  return {
    width: l,
    height: a,
    x: u,
    y: c
  };
}
function zg(e, t) {
  const n = Zn(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, o = yr(e), s = e.clientWidth * o.x, l = e.clientHeight * o.y, a = i * o.x, u = r * o.y;
  return {
    width: s,
    height: l,
    x: a,
    y: u
  };
}
function Ba(e, t, n) {
  let r;
  if (t === "viewport" || t === "layoutViewport")
    r = jg(e, n, t);
  else if (t === "document")
    r = Vg(gn(e));
  else if (Jt(t))
    r = zg(t, n);
  else {
    const i = bd(e);
    r = {
      x: t.x - i.x,
      y: t.y - i.y,
      width: t.width,
      height: t.height
    };
  }
  return Gi(r);
}
function Wg(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let r = Qr(e, [], !1).filter((l) => Jt(l) && er(l) !== "body"), i = null;
  const o = Qt(e).position === "fixed";
  let s = o ? Yn(e) : e;
  for (; Jt(s) && !Jr(s); ) {
    const l = Qt(s), a = ll(s), u = i ? i.position : o ? "fixed" : "";
    !a && (u === "fixed" || u === "absolute" && l.position === "static") ? r = r.filter((d) => d !== s) : i = l, s = Yn(s);
  }
  return t.set(e, r), r;
}
function Xg(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: r,
    strategy: i
  } = e;
  const s = [...n === "clippingAncestors" ? yo(t) ? [] : Wg(t, this._c) : [].concat(n), r], l = Ba(t, s[0], i);
  let a = l.top, u = l.right, c = l.bottom, d = l.left;
  for (let f = 1; f < s.length; f++) {
    const p = Ba(t, s[f], i);
    a = fn(p.top, a), u = En(p.right, u), c = En(p.bottom, c), d = fn(p.left, d);
  }
  return {
    width: u - d,
    height: c - a,
    x: d,
    y: a
  };
}
function Kg(e) {
  const {
    width: t,
    height: n
  } = vd(e);
  return {
    width: t,
    height: n
  };
}
function Yg(e, t, n) {
  const r = On(t), i = gn(t), o = n === "fixed", s = Zn(e, !0, o, t);
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const a = pn(0);
  if ((r || !o) && ((er(t) !== "body" || go(i)) && (l = vo(t)), r)) {
    const f = Zn(t, !0, o, t);
    a.x = f.x + t.clientLeft, a.y = f.y + t.clientTop;
  }
  !r && i && (a.x = bo(i));
  const u = i && !r && !o ? Pd(i, l) : pn(0), c = s.left + l.scrollLeft - a.x - u.x, d = s.top + l.scrollTop - a.y - u.y;
  return {
    x: c,
    y: d,
    width: s.width,
    height: s.height
  };
}
function Yo(e) {
  return Qt(e).position === "static";
}
function Fa(e, t) {
  if (!On(e) || Qt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return gn(e) === n && (n = n.ownerDocument.body), n;
}
function Id(e, t) {
  const n = bt(e);
  if (yo(e))
    return n;
  if (!On(e)) {
    let i = Yn(e);
    for (; i && !Jr(i); ) {
      if (Jt(i) && !Yo(i))
        return i;
      i = Yn(i);
    }
    return n;
  }
  let r = Fa(e, t);
  for (; r && Bg(r) && Yo(r); )
    r = Fa(r, t);
  return r && Jr(r) && Yo(r) && !ll(r) ? n : r || $g(e) || n;
}
const Zg = async function(e) {
  const t = this.getOffsetParent || Id, n = this.getDimensions, r = await n(e.floating);
  return {
    reference: Yg(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function Jg(e) {
  return Qt(e).direction === "rtl";
}
const Qg = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Lg,
  getDocumentElement: gn,
  getClippingRect: Xg,
  getOffsetParent: Id,
  getElementRects: Zg,
  getClientRects: Hg,
  getDimensions: Kg,
  getScale: yr,
  isElement: Jt,
  isRTL: Jg
};
function _d(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function e0(e, t, n) {
  let r = null, i;
  const o = gn(e);
  function s() {
    var c;
    clearTimeout(i), (c = r) == null || c.disconnect(), r = null;
  }
  function l(c, d) {
    c === void 0 && (c = !1), d === void 0 && (d = 1), s();
    const f = e.getBoundingClientRect(), {
      left: p,
      top: h,
      width: g,
      height: v
    } = f;
    if (c || t(), !g || !v)
      return;
    const P = hi(h), b = hi(o.clientWidth - (p + g)), S = hi(o.clientHeight - (h + v)), _ = hi(p), N = {
      rootMargin: -P + "px " + -b + "px " + -S + "px " + -_ + "px",
      threshold: fn(0, En(1, d)) || 1
    };
    let C = !0;
    function A(z) {
      const R = z[0].intersectionRatio;
      if (!_d(f, e.getBoundingClientRect()))
        return l();
      if (R !== d) {
        if (!C)
          return l();
        R ? l(!1, R) : i = setTimeout(() => {
          l(!1, 1e-7);
        }, 1e3);
      }
      C = !1;
    }
    try {
      r = new IntersectionObserver(A, {
        ...N,
        // Handle <iframe>s
        root: o.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(A, N);
    }
    r.observe(e);
  }
  const a = bt(e), u = () => l(n);
  return a.addEventListener("resize", u), l(!0), () => {
    a.removeEventListener("resize", u), s();
  };
}
function t0(e, t, n, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: i = !0,
    ancestorResize: o = !0,
    elementResize: s = typeof ResizeObserver == "function",
    layoutShift: l = typeof IntersectionObserver == "function",
    animationFrame: a = !1
  } = r, u = ul(e), c = i || o ? [...u ? Qr(u) : [], ...t ? Qr(t) : []] : [];
  c.forEach((P) => {
    i && P.addEventListener("scroll", n), o && P.addEventListener("resize", n);
  });
  const d = u && l ? e0(u, n, o) : null;
  let f = -1, p = null;
  s && (p = new ResizeObserver((P) => {
    let [b] = P;
    b && b.target === u && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
      var S;
      (S = p) == null || S.observe(t);
    })), n();
  }), u && !a && p.observe(u), t && p.observe(t));
  let h, g = a ? Zn(e) : null;
  a && v();
  function v() {
    const P = Zn(e);
    g && !_d(g, P) && n(), g = P, h = requestAnimationFrame(v);
  }
  return n(), () => {
    var P;
    c.forEach((b) => {
      i && b.removeEventListener("scroll", n), o && b.removeEventListener("resize", n);
    }), d == null || d(), (P = p) == null || P.disconnect(), p = null, a && cancelAnimationFrame(h);
  };
}
const n0 = Eg, r0 = Dg, Na = Rg, i0 = Og, o0 = Tg, s0 = Ag, l0 = Mg, a0 = (e, t, n) => {
  const r = /* @__PURE__ */ new Map(), i = n ?? {}, o = {
    ...Qg,
    ...i.platform,
    _c: r
  };
  return Cg(e, t, {
    ...i,
    platform: o
  });
};
function u0(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Rs(e) {
  if (u0(e)) {
    const t = e.$el;
    return sl(t) && er(t) === "#comment" ? null : t;
  }
  return e;
}
function c0(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Rs(He(e.element));
      return n == null ? {} : s0({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function Sd(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function $a(e, t) {
  const n = Sd(e);
  return Math.round(t * n) / n;
}
function d0(e, t, n) {
  n === void 0 && (n = {});
  const r = n.whileElementsMounted, i = D(() => {
    var C;
    return (C = He(n.open)) != null ? C : !0;
  }), o = D(() => He(n.middleware)), s = D(() => {
    var C;
    return (C = He(n.placement)) != null ? C : "bottom";
  }), l = D(() => {
    var C;
    return (C = He(n.strategy)) != null ? C : "absolute";
  }), a = D(() => {
    var C;
    return (C = He(n.transform)) != null ? C : !0;
  }), u = D(() => Rs(e.value)), c = D(() => Rs(t.value)), d = /* @__PURE__ */ ee(0), f = /* @__PURE__ */ ee(0), p = /* @__PURE__ */ ee(l.value), h = /* @__PURE__ */ ee(s.value), g = /* @__PURE__ */ ro({}), v = /* @__PURE__ */ ee(!1), P = D(() => {
    const C = {
      position: p.value,
      left: "0",
      top: "0"
    };
    if (!c.value)
      return C;
    const A = $a(c.value, d.value), z = $a(c.value, f.value);
    return a.value ? {
      ...C,
      transform: "translate(" + A + "px, " + z + "px)",
      ...Sd(c.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: p.value,
      left: A + "px",
      top: z + "px"
    };
  });
  let b;
  function S() {
    if (u.value == null || c.value == null)
      return;
    const C = i.value;
    a0(u.value, c.value, {
      middleware: o.value,
      placement: s.value,
      strategy: l.value
    }).then((A) => {
      d.value = A.x, f.value = A.y, p.value = A.strategy, h.value = A.placement, g.value = A.middlewareData, v.value = C !== !1;
    });
  }
  function _() {
    typeof b == "function" && (b(), b = void 0);
  }
  function F() {
    if (_(), r === void 0) {
      S();
      return;
    }
    if (u.value != null && c.value != null) {
      b = r(u.value, c.value, S);
      return;
    }
  }
  function N() {
    i.value || (v.value = !1);
  }
  return Ae([o, s, l, i], S, {
    flush: "sync"
  }), Ae([u, c], F, {
    flush: "sync"
  }), Ae(i, N, {
    flush: "sync"
  }), Ns() && Su(_), {
    x: /* @__PURE__ */ Gn(d),
    y: /* @__PURE__ */ Gn(f),
    strategy: /* @__PURE__ */ Gn(p),
    placement: /* @__PURE__ */ Gn(h),
    middlewareData: /* @__PURE__ */ Gn(g),
    isPositioned: /* @__PURE__ */ Gn(v),
    floatingStyles: P,
    update: S
  };
}
const f0 = ["dir"], p0 = {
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
}, [JP, m0] = /* @__PURE__ */ tn("PopperContent");
var h0 = /* @__PURE__ */ Ce({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ Ap({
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
  }, { ...p0 }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, r = t, i = dd(), { forwardRef: o, currentElement: s } = Qe(), l = td(D(() => n.dir)), a = /* @__PURE__ */ ee(), u = /* @__PURE__ */ ee(), { width: c, height: d } = H1(u), f = D(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), p = D(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), h = D(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), g = D(() => ({
      padding: p.value,
      boundary: h.value.filter(pg),
      altBoundary: h.value.length > 0
    })), v = D(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip
    })), P = D(() => [
      n0({
        mainAxis: n.sideOffset + d.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && Na({
        ...g.value,
        ...v.value
      }),
      n.avoidCollisions && r0({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? l0() : void 0,
        ...g.value
      }),
      !n.prioritizePosition && n.avoidCollisions && Na({
        ...g.value,
        ...v.value
      }),
      i0({
        ...g.value,
        apply: ({ elements: te, rects: me, availableWidth: M, availableHeight: H }) => {
          const { width: x, height: q } = me.reference, pe = te.floating.style;
          pe.setProperty("--reka-popper-available-width", `${M}px`), pe.setProperty("--reka-popper-available-height", `${H}px`), pe.setProperty("--reka-popper-anchor-width", `${x}px`), pe.setProperty("--reka-popper-anchor-height", `${q}px`);
        }
      }),
      u.value && c0({
        element: u.value,
        padding: n.arrowPadding
      }),
      mg({
        arrowWidth: c.value,
        arrowHeight: d.value,
        dir: l.value
      }),
      n.hideWhenDetached && o0({
        strategy: "referenceHidden",
        ...g.value
      })
    ]), b = D(() => n.reference ?? i.anchor.value), { floatingStyles: S, placement: _, isPositioned: F, middlewareData: N } = d0(b, a, {
      strategy: n.positionStrategy,
      placement: f,
      whileElementsMounted: (...te) => t0(...te, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: P
    }), C = D(() => xs(_.value)[0]), A = D(() => xs(_.value)[1]);
    Zu(() => {
      F.value && r("placed");
    });
    const z = D(() => {
      var me;
      const te = ((me = N.value.arrow) == null ? void 0 : me.centerOffset) !== 0;
      return n.hideShiftedArrow && te;
    }), R = /* @__PURE__ */ ee("");
    Pt(() => {
      s.value && (R.value = window.getComputedStyle(s.value).zIndex);
    });
    const L = D(() => {
      var te;
      return ((te = N.value.arrow) == null ? void 0 : te.x) ?? 0;
    }), Z = D(() => {
      var te;
      return ((te = N.value.arrow) == null ? void 0 : te.y) ?? 0;
    });
    return m0({
      placedSide: C,
      onArrowChange: (te) => u.value = te,
      arrowX: L,
      arrowY: Z,
      shouldHideArrow: z
    }), (te, me) => {
      var M, H, x;
      return O(), Y("div", {
        ref_key: "floatingRef",
        ref: a,
        "data-reka-popper-content-wrapper": "",
        dir: I(l),
        style: kt({
          ...I(S),
          transform: I(F) ? I(S).transform : "translate(0, -200%)",
          minWidth: "max-content",
          zIndex: R.value,
          "--reka-popper-transform-origin": [(M = I(N).transformOrigin) == null ? void 0 : M.x, (H = I(N).transformOrigin) == null ? void 0 : H.y].join(" "),
          ...((x = I(N).hide) == null ? void 0 : x.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        })
      }, [n.memoDependencies ? am([
        n.asChild,
        n.as,
        C.value,
        A.value,
        I(F),
        ...Object.values(te.$attrs),
        ...n.memoDependencies
      ], () => (O(), _e(I(yt), Xe({
        key: 0,
        ref: I(o)
      }, te.$attrs, {
        "as-child": n.asChild,
        as: n.as,
        "data-side": C.value,
        "data-align": A.value,
        style: { animation: I(F) ? void 0 : "none" }
      }), {
        default: ue(() => [ke(te.$slots, "default")]),
        _: 3
      }, 16, [
        "as-child",
        "as",
        "data-side",
        "data-align",
        "style"
      ])), me, 0) : (O(), _e(I(yt), Xe({
        key: 1,
        ref: I(o)
      }, te.$attrs, {
        "as-child": n.asChild,
        as: n.as,
        "data-side": C.value,
        "data-align": A.value,
        dir: I(l),
        style: { animation: I(F) ? void 0 : "none" }
      }), {
        default: ue(() => [ke(te.$slots, "default")]),
        _: 3
      }, 16, [
        "as-child",
        "as",
        "data-side",
        "data-align",
        "dir",
        "style"
      ]))], 12, f0);
    };
  }
}), wd = h0;
function g0(e) {
  const t = ri({ nonce: /* @__PURE__ */ ee() });
  return D(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
const [xd] = /* @__PURE__ */ tn("FieldRoot"), y0 = [
  " ",
  "Enter",
  "ArrowUp",
  "ArrowDown"
], v0 = [" ", "Enter"], Mt = 10;
function Li(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((r) => Ts(r, t, n)) : Ts(e, t, n);
}
function Ts(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : i1(e, t);
}
function b0(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
const P0 = ["value"], [tr, Cd] = /* @__PURE__ */ tn("SelectRoot");
var I0 = /* @__PURE__ */ Ce({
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
    const n = e, r = t, { multiple: i, dir: o } = /* @__PURE__ */ Wn(n), s = xd(null), l = D(() => n.name ?? (s == null ? void 0 : s.name.value)), a = D(() => s ? n.required || s.required.value : n.required), u = D(() => !!(n.disabled || s != null && s.disabled.value)), c = /* @__PURE__ */ _s(n, "modelValue", r, {
      defaultValue: n.defaultValue ?? (i.value ? [] : void 0),
      passive: n.modelValue === void 0,
      deep: !0
    }), d = /* @__PURE__ */ _s(n, "open", r, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), f = /* @__PURE__ */ ee(), p = /* @__PURE__ */ ee(), h = /* @__PURE__ */ ee({
      x: 0,
      y: 0
    }), g = D(() => {
      var N;
      return i.value && Array.isArray(c.value) ? ((N = c.value) == null ? void 0 : N.length) === 0 : ba(c.value);
    });
    Ae(c, () => {
      s == null || s.reportControlState({ filled: !g.value });
    }), wr({ isProvider: !0 });
    const v = td(o), P = T1(f), b = /* @__PURE__ */ ee(/* @__PURE__ */ new Set()), S = D(() => Array.from(b.value).map((N) => N.value).join(";"));
    function _(N) {
      let C;
      if (i.value) {
        const A = Array.isArray(c.value) ? [...c.value] : [], z = A.findIndex((R) => Ts(R, N, n.by));
        z === -1 ? A.push(N) : A.splice(z, 1), C = [...A];
      } else C = N;
      c.value = C, s == null || s.handleControlInput({ value: C });
    }
    function F(N) {
      return Array.from(b.value).find((C) => Li(N, C.value, n.by));
    }
    return Cd({
      triggerElement: f,
      onTriggerChange: (N) => {
        f.value = N;
      },
      valueElement: p,
      onValueElementChange: (N) => {
        p.value = N;
      },
      contentId: "",
      modelValue: c,
      onValueChange: _,
      by: n.by,
      open: d,
      multiple: i,
      required: a,
      onOpenChange: (N) => {
        d.value = N;
      },
      dir: v,
      triggerPointerDownPosRef: h,
      disabled: u,
      isEmptyModelValue: g,
      optionsSet: b,
      onOptionAdd: (N) => {
        const C = F(N.value);
        C && b.value.delete(C), b.value.add(N);
      },
      onOptionRemove: (N) => {
        const C = F(N.value);
        C && b.value.delete(C);
      }
    }), (N, C) => (O(), _e(I(fd), null, {
      default: ue(() => [ke(N.$slots, "default", {
        modelValue: I(c),
        open: I(d)
      }), I(P) && l.value ? (O(), _e(w0, {
        key: S.value,
        "aria-hidden": "true",
        tabindex: "-1",
        multiple: I(i),
        required: a.value,
        name: l.value,
        autocomplete: e.autocomplete,
        disabled: u.value,
        value: I(c)
      }, {
        default: ue(() => [I(ba)(I(c)) ? (O(), Y("option", {
          key: 0,
          value: e.nullableValue
        }, null, 8, P0)) : Oe("v-if", !0), (O(!0), Y(be, null, Je(Array.from(b.value), (A) => (O(), Y("option", Xe({ key: A.value ?? "" }, { ref_for: !0 }, A), null, 16))), 128))]),
        _: 1
      }, 8, [
        "multiple",
        "required",
        "name",
        "autocomplete",
        "disabled",
        "value"
      ])) : Oe("v-if", !0)]),
      _: 3
    }));
  }
}), _0 = I0, S0 = /* @__PURE__ */ Ce({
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
    const t = e, n = /* @__PURE__ */ ee(), r = tr();
    Ae(() => t.value, (o, s) => {
      const l = window.HTMLSelectElement.prototype, u = Object.getOwnPropertyDescriptor(l, "value").set;
      if (o !== s && u && n.value) {
        const c = new Event("change", { bubbles: !0 });
        u.call(n.value, o), n.value.dispatchEvent(c);
      }
    });
    function i(o) {
      r.onValueChange(o.target.value);
    }
    return (o, s) => (O(), _e(I(cd), { "as-child": "" }, {
      default: ue(() => [T("select", Xe({
        ref_key: "selectElement",
        ref: n
      }, t, { onInput: i }), [ke(o.$slots, "default")], 16)]),
      _: 3
    }));
  }
}), w0 = S0, x0 = /* @__PURE__ */ Ce({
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
      default: Mt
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
    const n = mo(e);
    return (r, i) => (O(), _e(I(wd), Xe(I(n), { style: {
      boxSizing: "border-box",
      "--reka-select-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-select-content-available-width": "var(--reka-popper-available-width)",
      "--reka-select-content-available-height": "var(--reka-popper-available-height)",
      "--reka-select-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-select-trigger-height": "var(--reka-popper-anchor-height)"
    } }), {
      default: ue(() => [ke(r.$slots, "default")]),
      _: 3
    }, 16));
  }
}), C0 = x0;
const A0 = {
  onViewportChange: () => {
  },
  itemTextRefCallback: () => {
  },
  itemRefCallback: () => {
  }
}, [nr, Ad] = /* @__PURE__ */ tn("SelectContent");
var R0 = /* @__PURE__ */ Ce({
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
    const n = e, r = t, i = tr();
    R1(), x1(n.bodyLock);
    const { CollectionSlot: o, getItems: s } = wr(), l = /* @__PURE__ */ ee();
    L1(l);
    const { search: a, handleTypeaheadSearch: u } = id(), c = /* @__PURE__ */ ee(), d = /* @__PURE__ */ ee(), f = /* @__PURE__ */ ee(), p = /* @__PURE__ */ ee(!1), h = /* @__PURE__ */ ee(!1), g = /* @__PURE__ */ ee(!1);
    function v() {
      d.value && l.value && Aa([d.value, l.value]);
    }
    Ae(p, () => {
      v();
    });
    const { onOpenChange: P, triggerPointerDownPosRef: b } = i;
    Pt((C) => {
      if (!l.value) return;
      let A = {
        x: 0,
        y: 0
      };
      const z = (L) => {
        var Z, te;
        A = {
          x: Math.abs(Math.round(L.pageX) - (((Z = b.value) == null ? void 0 : Z.x) ?? 0)),
          y: Math.abs(Math.round(L.pageY) - (((te = b.value) == null ? void 0 : te.y) ?? 0))
        };
      }, R = (L) => {
        var Z;
        L.pointerType !== "touch" && (A.x <= 10 && A.y <= 10 ? L.preventDefault() : (Z = l.value) != null && Z.contains(L.target) || P(!1), document.removeEventListener("pointermove", z), b.value = null);
      };
      b.value !== null && (document.addEventListener("pointermove", z), document.addEventListener("pointerup", R, {
        capture: !0,
        once: !0
      })), C(() => {
        document.removeEventListener("pointermove", z), document.removeEventListener("pointerup", R, { capture: !0 });
      });
    });
    function S(C) {
      const A = C.ctrlKey || C.altKey || C.metaKey;
      if (C.key === "Tab" && C.preventDefault(), C.code === "Space") {
        if (a.value === "") return;
        C.preventDefault();
      }
      if (!A && C.key.length === 1 && u(C.key, s()), [
        "ArrowUp",
        "ArrowDown",
        "Home",
        "End"
      ].includes(C.key)) {
        let R = [...s().map((L) => L.ref)];
        if (["ArrowUp", "End"].includes(C.key) && (R = R.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(C.key)) {
          const L = C.target, Z = R.indexOf(L);
          R = n.loop ? od(R, Z + 1) : R.slice(Z + 1);
        }
        setTimeout(() => Aa(R)), C.preventDefault();
      }
    }
    const _ = h1(n, "loop"), F = D(() => n.position === "popper" ? _ : {}), N = mo(F.value);
    return Ad({
      content: l,
      viewport: c,
      onViewportChange: (C) => {
        c.value = C;
      },
      itemRefCallback: (C, A, z) => {
        const R = !h.value && !z, L = Li(i.modelValue.value, A, i.by);
        if (i.multiple.value) {
          if (g.value) return;
          (L || R) && (d.value = C, L && (g.value = !0));
        } else (L || R) && (d.value = C);
        R && (h.value = !0);
      },
      selectedItem: d,
      selectedItemText: f,
      onItemLeave: () => {
        var C;
        (C = l.value) == null || C.focus();
      },
      itemTextRefCallback: (C, A, z) => {
        const R = !h.value && !z;
        (Li(i.modelValue.value, A, i.by) || R) && (f.value = C);
      },
      focusSelectedItem: v,
      position: n.position,
      isPositioned: p,
      searchRef: a
    }), (C, A) => (O(), _e(I(o), null, {
      default: ue(() => [Pe(I(lg), {
        "as-child": "",
        onMountAutoFocus: A[6] || (A[6] = gr(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: A[7] || (A[7] = (z) => {
          var R;
          r("closeAutoFocus", z), !z.defaultPrevented && ((R = I(i).triggerElement.value) == null || R.focus({ preventScroll: !0 }), z.preventDefault());
        })
      }, {
        default: ue(() => [Pe(I(ld), {
          "as-child": "",
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onFocusOutside: A[2] || (A[2] = gr(() => {
          }, ["prevent"])),
          onDismiss: A[3] || (A[3] = (z) => I(i).onOpenChange(!1)),
          onEscapeKeyDown: A[4] || (A[4] = (z) => r("escapeKeyDown", z)),
          onPointerDownOutside: A[5] || (A[5] = (z) => r("pointerDownOutside", z))
        }, {
          default: ue(() => [(O(), _e(qs(e.position === "popper" ? C0 : D0), Xe({
            ...C.$attrs,
            ...I(N)
          }, {
            id: I(i).contentId,
            ref: (z) => {
              if (!z) return;
              const R = I(Zt)(z);
              R != null && R.hasAttribute("data-reka-popper-content-wrapper") ? l.value = R.firstElementChild : l.value = R;
            },
            role: "listbox",
            "data-state": I(i).open.value ? "open" : "closed",
            dir: I(i).dir.value,
            style: {
              display: "flex",
              flexDirection: "column",
              outline: "none"
            },
            onContextmenu: A[0] || (A[0] = gr(() => {
            }, ["prevent"])),
            onPlaced: A[1] || (A[1] = (z) => p.value = !0),
            onKeydown: S
          }), {
            default: ue(() => [ke(C.$slots, "default")]),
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
}), T0 = R0;
const [cl, k0] = /* @__PURE__ */ tn("SelectItemAlignedPosition");
var E0 = /* @__PURE__ */ Ce({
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
    const n = e, r = t, { getItems: i } = wr(), o = tr(), s = nr(), l = /* @__PURE__ */ ee(!1), a = /* @__PURE__ */ ee(!0), u = /* @__PURE__ */ ee(), { forwardRef: c, currentElement: d } = Qe(), { viewport: f, selectedItem: p, selectedItemText: h, focusSelectedItem: g } = s;
    function v() {
      if (o.triggerElement.value && o.valueElement.value && u.value && d.value && (f != null && f.value) && (p != null && p.value) && (h != null && h.value)) {
        const S = o.triggerElement.value.getBoundingClientRect(), _ = d.value.getBoundingClientRect(), F = o.valueElement.value.getBoundingClientRect(), N = h.value.getBoundingClientRect();
        if (o.dir.value !== "rtl") {
          const k = N.left - _.left, j = F.left - k, U = S.left - j, ie = S.width + U, m = Math.max(ie, _.width), y = window.innerWidth - Mt, w = va(j, Mt, Math.max(Mt, y - m));
          u.value.style.minWidth = `${ie}px`, u.value.style.left = `${w}px`;
        } else {
          const k = _.right - N.right, j = window.innerWidth - F.right - k, U = window.innerWidth - S.right - j, ie = S.width + U, m = Math.max(ie, _.width), y = window.innerWidth - Mt, w = va(j, Mt, Math.max(Mt, y - m));
          u.value.style.minWidth = `${ie}px`, u.value.style.right = `${w}px`;
        }
        const C = i().map((k) => k.ref), A = window.innerHeight - Mt * 2, z = f.value.scrollHeight, R = window.getComputedStyle(d.value), L = Number.parseInt(R.borderTopWidth, 10), Z = Number.parseInt(R.paddingTop, 10), te = Number.parseInt(R.borderBottomWidth, 10), me = Number.parseInt(R.paddingBottom, 10), M = L + Z + z + me + te, H = Math.min(p.value.offsetHeight * 5, M), x = window.getComputedStyle(f.value), q = Number.parseInt(x.paddingTop, 10), pe = Number.parseInt(x.paddingBottom, 10), J = S.top + S.height / 2 - Mt, Se = A - J, de = p.value.offsetHeight / 2, ae = p.value.offsetTop + de, xe = L + Z + ae, ge = M - xe;
        if (xe <= J) {
          const k = p.value === C.at(-1);
          u.value.style.bottom = "0px";
          const j = d.value.clientHeight - f.value.offsetTop - f.value.offsetHeight, U = Math.max(Se, de + (k ? pe : 0) + j + te), ie = xe + U;
          u.value.style.height = `${ie}px`;
        } else {
          const k = p.value === C[0];
          u.value.style.top = "0px";
          const U = Math.max(J, L + f.value.offsetTop + (k ? q : 0) + de) + ge;
          u.value.style.height = `${U}px`, f.value.scrollTop = xe - J + f.value.offsetTop;
        }
        u.value.style.margin = `${Mt}px 0`, u.value.style.minHeight = `${H}px`, u.value.style.maxHeight = `${A}px`, r("placed"), requestAnimationFrame(() => l.value = !0);
      }
    }
    const P = /* @__PURE__ */ ee("");
    Rt(async () => {
      await mt(), v(), d.value && (P.value = window.getComputedStyle(d.value).zIndex);
    });
    function b(S) {
      S && a.value === !0 && (v(), g == null || g(), a.value = !1);
    }
    return _1(o.triggerElement, () => {
      v();
    }), k0({
      contentWrapper: u,
      shouldExpandOnScrollRef: l,
      onScrollButtonChange: b
    }), (S, _) => (O(), Y("div", {
      ref_key: "contentWrapperElement",
      ref: u,
      style: kt({
        display: "flex",
        flexDirection: "column",
        position: "fixed",
        zIndex: P.value
      })
    }, [Pe(I(yt), Xe({
      ref: I(c),
      style: {
        boxSizing: "border-box",
        maxHeight: "100%"
      }
    }, {
      ...S.$attrs,
      ...n
    }), {
      default: ue(() => [ke(S.$slots, "default")]),
      _: 3
    }, 16)], 4));
  }
}), D0 = E0, M0 = /* @__PURE__ */ Ce({
  inheritAttrs: !1,
  __name: "SelectProvider",
  props: { context: {
    type: Object,
    required: !0
  } },
  setup(e) {
    return Cd(e.context), Ad(A0), (n, r) => ke(n.$slots, "default");
  }
}), O0 = M0;
const B0 = { key: 1 };
var F0 = /* @__PURE__ */ Ce({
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
    const n = e, i = nd(n, t), o = tr(), s = /* @__PURE__ */ ee();
    Rt(() => {
      s.value = new DocumentFragment();
    });
    const l = /* @__PURE__ */ ee(), a = D(() => n.forceMount || o.open.value), u = /* @__PURE__ */ ee(a.value);
    let c;
    function d() {
      c && (clearTimeout(c), c = void 0);
    }
    return Ae(a, (f, p, h) => {
      d(), c = setTimeout(() => {
        u.value = a.value, c = void 0;
      }), h(d);
    }), Qn(d), (f, p) => {
      var h;
      return a.value || u.value || (h = l.value) != null && h.present ? (O(), _e(I(nl), {
        key: 0,
        ref_key: "presenceRef",
        ref: l,
        present: a.value
      }, {
        default: ue(() => [Pe(T0, Bs(co({
          ...I(i),
          ...f.$attrs
        })), {
          default: ue(() => [ke(f.$slots, "default")]),
          _: 3
        }, 16)]),
        _: 3
      }, 8, ["present"])) : s.value ? (O(), Y("div", B0, [(O(), _e(ec, { to: s.value }, [Pe(O0, { context: I(o) }, {
        default: ue(() => [ke(f.$slots, "default")]),
        _: 3
      }, 8, ["context"])], 8, ["to"]))])) : Oe("v-if", !0);
    };
  }
}), N0 = F0;
const [Rd, $0] = /* @__PURE__ */ tn("SelectItem");
var U0 = /* @__PURE__ */ Ce({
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
    const n = e, r = t, { disabled: i } = /* @__PURE__ */ Wn(n), o = tr(), s = nr(), { forwardRef: l, currentElement: a } = Qe(), { CollectionItem: u } = wr(), c = D(() => {
      var _;
      return Li((_ = o.modelValue) == null ? void 0 : _.value, n.value, o.by);
    }), d = /* @__PURE__ */ ee(!1), f = /* @__PURE__ */ ee(n.textValue ?? ""), p = tl(void 0, "reka-select-item-text"), h = "select.select";
    async function g(_) {
      if (_.defaultPrevented) return;
      const F = {
        originalEvent: _,
        value: n.value
      };
      Qs(h, v, F);
    }
    async function v(_) {
      await mt(), r("select", _), !_.defaultPrevented && (i.value || (o.onValueChange(n.value), o.multiple.value || o.onOpenChange(!1)));
    }
    async function P(_) {
      var F, N;
      await mt(), !_.defaultPrevented && (i.value ? (F = s.onItemLeave) == null || F.call(s) : (N = _.currentTarget) == null || N.focus({ preventScroll: !0 }));
    }
    async function b(_) {
      var F;
      await mt(), !_.defaultPrevented && _.currentTarget === St() && ((F = s.onItemLeave) == null || F.call(s));
    }
    async function S(_) {
      var N;
      await mt(), !(_.defaultPrevented || ((N = s.searchRef) == null ? void 0 : N.value) !== "" && _.key === " ") && (v0.includes(_.key) && g(_), _.key === " " && _.preventDefault());
    }
    if (n.value === "") throw new Error("A <SelectItem /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
    return Rt(() => {
      a.value && s.itemRefCallback(a.value, n.value, n.disabled);
    }), $0({
      value: n.value,
      disabled: i,
      textId: p,
      isSelected: c,
      onItemTextChange: (_) => {
        f.value = ((f.value || (_ == null ? void 0 : _.textContent)) ?? "").trim();
      }
    }), (_, F) => (O(), _e(I(u), { value: { textValue: f.value } }, {
      default: ue(() => [Pe(I(yt), {
        ref: I(l),
        role: "option",
        "aria-labelledby": I(p),
        "data-highlighted": d.value ? "" : void 0,
        "aria-selected": c.value,
        "data-state": c.value ? "checked" : "unchecked",
        "aria-disabled": I(i) || void 0,
        "data-disabled": I(i) ? "" : void 0,
        tabindex: I(i) ? void 0 : -1,
        as: e.as,
        "as-child": e.asChild,
        onFocus: F[0] || (F[0] = (N) => d.value = !0),
        onBlur: F[1] || (F[1] = (N) => d.value = !1),
        onPointerup: g,
        onPointerdown: F[2] || (F[2] = (N) => {
          N.currentTarget.focus({ preventScroll: !0 });
        }),
        onTouchend: F[3] || (F[3] = gr(() => {
        }, ["prevent", "stop"])),
        onPointermove: P,
        onPointerleave: b,
        onKeydown: S
      }, {
        default: ue(() => [ke(_.$slots, "default", { selected: c.value })]),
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
}), G0 = U0, L0 = /* @__PURE__ */ Ce({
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
    const { forwardRef: t } = Qe(), n = Rd();
    return (r, i) => (O(), _e(I(nl), { present: e.forceMount || I(n).isSelected.value }, {
      default: ue(() => [Pe(I(yt), {
        ref: I(t),
        "aria-hidden": "true",
        "data-state": I(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: ue(() => [ke(r.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), H0 = L0, V0 = /* @__PURE__ */ Ce({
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
    const t = e, n = tr(), r = nr(), i = Rd(), { forwardRef: o, currentElement: s } = Qe(), l = D(() => {
      var a, u;
      return {
        value: i.value,
        disabled: i.disabled.value,
        textContent: ((a = s.value) == null ? void 0 : a.textContent) ?? ((u = i.value) == null ? void 0 : u.toString()) ?? ""
      };
    });
    return Rt(() => {
      s.value && (i.onItemTextChange(s.value), r.itemTextRefCallback(s.value, i.value, i.disabled.value), n.onOptionAdd(l.value));
    }), Qn(() => {
      n.onOptionRemove(l.value);
    }), (a, u) => (O(), _e(I(yt), Xe({
      id: I(i).textId,
      ref: I(o)
    }, {
      ...t,
      ...a.$attrs
    }), {
      default: ue(() => [ke(a.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), q0 = V0, j0 = /* @__PURE__ */ Ce({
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
    return (n, r) => (O(), _e(I(ud), Bs(co(t)), {
      default: ue(() => [ke(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), z0 = j0, W0 = /* @__PURE__ */ Ce({
  __name: "SelectScrollButtonImpl",
  emits: ["autoScroll"],
  setup(e, { emit: t }) {
    const n = t, { getItems: r } = wr(), i = nr(), o = /* @__PURE__ */ ee(null);
    function s() {
      o.value !== null && (window.clearInterval(o.value), o.value = null);
    }
    Pt(() => {
      const u = r().map((c) => c.ref).find((c) => c === St());
      u == null || u.scrollIntoView({ block: "nearest" });
    });
    function l() {
      o.value === null && (o.value = window.setInterval(() => {
        n("autoScroll");
      }, 50));
    }
    function a() {
      var u;
      (u = i.onItemLeave) == null || u.call(i), o.value === null && (o.value = window.setInterval(() => {
        n("autoScroll");
      }, 50));
    }
    return Xn(() => s()), (u, c) => {
      var d;
      return O(), _e(I(yt), Xe({
        "aria-hidden": "true",
        style: { flexShrink: 0 }
      }, (d = u.$parent) == null ? void 0 : d.$props, {
        onPointerdown: l,
        onPointermove: a,
        onPointerleave: c[0] || (c[0] = () => {
          s();
        })
      }), {
        default: ue(() => [ke(u.$slots, "default")]),
        _: 3
      }, 16);
    };
  }
}), Td = W0, X0 = /* @__PURE__ */ Ce({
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
    const t = nr(), n = t.position === "item-aligned" ? cl() : void 0, { forwardRef: r, currentElement: i } = Qe(), o = /* @__PURE__ */ ee(!1);
    return Pt((s) => {
      var a, u;
      if ((a = t.viewport) != null && a.value && ((u = t.isPositioned) != null && u.value)) {
        let d = function() {
          const f = c.scrollHeight - c.clientHeight;
          o.value = Math.ceil(c.scrollTop) < f;
        };
        var l = d;
        const c = t.viewport.value;
        d(), c.addEventListener("scroll", d), s(() => c.removeEventListener("scroll", d));
      }
    }), Ae(i, () => {
      i.value && (n == null || n.onScrollButtonChange(i.value));
    }), (s, l) => o.value ? (O(), _e(Td, {
      key: 0,
      ref: I(r),
      onAutoScroll: l[0] || (l[0] = () => {
        const { viewport: a, selectedItem: u } = I(t);
        a != null && a.value && (u != null && u.value) && (a.value.scrollTop = a.value.scrollTop + u.value.offsetHeight);
      })
    }, {
      default: ue(() => [ke(s.$slots, "default")]),
      _: 3
    }, 512)) : Oe("v-if", !0);
  }
}), K0 = X0, Y0 = /* @__PURE__ */ Ce({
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
    const t = nr(), n = t.position === "item-aligned" ? cl() : void 0, { forwardRef: r, currentElement: i } = Qe(), o = /* @__PURE__ */ ee(!1);
    return Pt((s) => {
      var a, u;
      if ((a = t.viewport) != null && a.value && ((u = t.isPositioned) != null && u.value)) {
        let d = function() {
          o.value = c.scrollTop > 0;
        };
        var l = d;
        const c = t.viewport.value;
        d(), c.addEventListener("scroll", d), s(() => c.removeEventListener("scroll", d));
      }
    }), Ae(i, () => {
      i.value && (n == null || n.onScrollButtonChange(i.value));
    }), (s, l) => o.value ? (O(), _e(Td, {
      key: 0,
      ref: I(r),
      onAutoScroll: l[0] || (l[0] = () => {
        const { viewport: a, selectedItem: u } = I(t);
        a != null && a.value && (u != null && u.value) && (a.value.scrollTop = a.value.scrollTop - u.value.offsetHeight);
      })
    }, {
      default: ue(() => [ke(s.$slots, "default")]),
      _: 3
    }, 512)) : Oe("v-if", !0);
  }
}), Z0 = Y0, J0 = /* @__PURE__ */ Ce({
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
    const t = e, n = tr(), { forwardRef: r, currentElement: i } = Qe(), o = D(() => {
      var R;
      return ((R = n.disabled) == null ? void 0 : R.value) || t.disabled;
    });
    n.contentId || (n.contentId = tl(void 0, "reka-select-content")), Rt(() => {
      n.onTriggerChange(i.value);
    });
    const s = xd(null), l = xp();
    function a() {
      return l.id ?? (s == null ? void 0 : s.fieldId.value);
    }
    function u() {
      const R = (L, Z) => [L, Z].filter(Boolean).join(" ") || void 0;
      return {
        ...s == null ? void 0 : s.dataAttributes.value,
        id: a(),
        "aria-labelledby": R(l["aria-labelledby"], s == null ? void 0 : s.labelId.value),
        "aria-describedby": R(l["aria-describedby"], s == null ? void 0 : s.describedBy.value),
        "aria-invalid": l["aria-invalid"] ?? ((s == null ? void 0 : s.invalid.value) || void 0)
      };
    }
    function c() {
      s == null || s.handleControlFocus();
    }
    function d() {
      s == null || s.handleControlBlur();
    }
    let f;
    Rt(() => {
      f = s == null ? void 0 : s.registerControl({
        id: a,
        element: () => i.value,
        getValue: () => n.modelValue.value,
        required: () => {
          var R;
          return !!((R = n.required) != null && R.value);
        }
      });
    }), Xn(() => f == null ? void 0 : f());
    const { getItems: p } = wr(), { search: h, handleTypeaheadSearch: g, resetTypeahead: v } = id();
    function P() {
      o.value || (n.onOpenChange(!0), v());
    }
    function b(R) {
      P(), n.triggerPointerDownPosRef.value = {
        x: Math.round(R.pageX),
        y: Math.round(R.pageY)
      };
    }
    function S(R) {
      return R.button === 0 && R.ctrlKey === !1;
    }
    let _ = !1;
    function F(R) {
      if (R.defaultPrevented) return;
      if (R.pointerType === "touch") return R.preventDefault();
      const L = R.target;
      L.hasPointerCapture(R.pointerId) && L.releasePointerCapture(R.pointerId), S(R) && (b(R), _ = !0);
    }
    function N(R) {
      R.defaultPrevented || S(R) && R.preventDefault();
    }
    function C(R) {
      var L;
      if (R.defaultPrevented) {
        _ = !1;
        return;
      }
      _ || (L = R.currentTarget) == null || L.focus(), _ = !1;
    }
    function A(R) {
      R.defaultPrevented || (R.preventDefault(), R.pointerType === "touch" && b(R));
    }
    function z(R) {
      if (R.defaultPrevented) return;
      const L = h.value !== "";
      !(R.ctrlKey || R.altKey || R.metaKey) && R.key.length === 1 && g(R.key, p()), !(L && R.key === " ") && y0.includes(R.key) && (P(), R.preventDefault());
    }
    return (R, L) => (O(), _e(I(pd), {
      "as-child": "",
      reference: e.reference
    }, {
      default: ue(() => {
        var Z, te, me, M;
        return [Pe(I(yt), Xe(u(), {
          ref: I(r),
          role: "combobox",
          type: e.as === "button" ? "button" : void 0,
          "aria-controls": I(n).open.value ? I(n).contentId : void 0,
          "aria-expanded": I(n).open.value || !1,
          "aria-required": (Z = I(n).required) == null ? void 0 : Z.value,
          "aria-autocomplete": "none",
          disabled: o.value,
          dir: (te = I(n)) == null ? void 0 : te.dir.value,
          "data-state": (me = I(n)) != null && me.open.value ? "open" : "closed",
          "data-disabled": o.value ? "" : void 0,
          "data-placeholder": I(b0)((M = I(n).modelValue) == null ? void 0 : M.value) ? "" : void 0,
          "as-child": e.asChild,
          as: e.as,
          onClick: C,
          onPointerdown: F,
          onMousedown: N,
          onFocus: c,
          onBlur: d,
          onPointerup: A,
          onKeydown: z
        }), {
          default: ue(() => [ke(R.$slots, "default")]),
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
}), Q0 = J0, ey = /* @__PURE__ */ Ce({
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
    const t = e, { nonce: n } = /* @__PURE__ */ Wn(t), r = g0(n), i = nr(), o = i.position === "item-aligned" ? cl() : void 0, { forwardRef: s, currentElement: l } = Qe();
    Rt(() => {
      i == null || i.onViewportChange(l.value);
    });
    const a = /* @__PURE__ */ ee(0);
    function u(c) {
      const d = c.currentTarget, { shouldExpandOnScrollRef: f, contentWrapper: p } = o ?? {};
      if (f != null && f.value && (p != null && p.value)) {
        const h = Math.abs(a.value - d.scrollTop);
        if (h > 0) {
          const g = window.innerHeight - Mt * 2, v = Number.parseFloat(p.value.style.minHeight), P = Number.parseFloat(p.value.style.height), b = Math.max(v, P);
          if (b < g) {
            const S = b + h, _ = Math.min(g, S), F = S - _;
            p.value.style.height = `${_}px`, p.value.style.bottom === "0px" && (d.scrollTop = F > 0 ? F : 0, p.value.style.justifyContent = "flex-end");
          }
        }
      }
      a.value = d.scrollTop;
    }
    return (c, d) => (O(), Y(be, null, [Pe(I(yt), Xe({
      ref: I(s),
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
      default: ue(() => [ke(c.$slots, "default")]),
      _: 3
    }, 16), Pe(I(yt), {
      as: "style",
      nonce: I(r)
    }, {
      default: ue(() => [...d[0] || (d[0] = [ft(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-select-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-select-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), ty = ey;
const [Po, ny] = /* @__PURE__ */ tn("TooltipProvider");
var ry = /* @__PURE__ */ Ce({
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
    const t = e, { delayDuration: n, skipDelayDuration: r, disableHoverableContent: i, disableClosingTrigger: o, ignoreNonKeyboardFocus: s, disabled: l, content: a } = /* @__PURE__ */ Wn(t);
    Qe();
    const u = /* @__PURE__ */ ee(!0), c = /* @__PURE__ */ ee(!1), { start: d, stop: f } = Kc(() => {
      u.value = !0;
    }, r, { immediate: !1 });
    return ny({
      isOpenDelayed: u,
      delayDuration: n,
      onOpen() {
        f(), u.value = !1;
      },
      onClose() {
        d();
      },
      isPointerInTransitRef: c,
      disableHoverableContent: i,
      disableClosingTrigger: o,
      disabled: l,
      ignoreNonKeyboardFocus: s,
      content: a
    }), (p, h) => ke(p.$slots, "default");
  }
}), iy = ry;
const kd = "tooltip.open", [Io, oy] = /* @__PURE__ */ tn("TooltipRoot");
var sy = /* @__PURE__ */ Ce({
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
    Qe();
    const i = Po(), o = D(() => n.disableHoverableContent ?? i.disableHoverableContent.value), s = D(() => n.disableClosingTrigger ?? i.disableClosingTrigger.value), l = D(() => n.disabled ?? i.disabled.value), a = D(() => n.delayDuration ?? i.delayDuration.value), u = D(() => n.ignoreNonKeyboardFocus ?? i.ignoreNonKeyboardFocus.value), c = /* @__PURE__ */ _s(n, "open", r, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    });
    Ae(c, (S) => {
      i.onClose && (S ? (i.onOpen(), document.dispatchEvent(new CustomEvent(kd))) : i.onClose());
    });
    const d = /* @__PURE__ */ ee(!1), f = /* @__PURE__ */ ee(), p = D(() => c.value ? d.value ? "delayed-open" : "instant-open" : "closed"), { start: h, stop: g } = Kc(() => {
      d.value = !0, c.value = !0;
    }, a, { immediate: !1 });
    function v() {
      g(), d.value = !1, c.value = !0;
    }
    function P() {
      g(), c.value = !1;
    }
    function b() {
      h();
    }
    return oy({
      contentId: "",
      open: c,
      stateAttribute: p,
      trigger: f,
      onTriggerChange(S) {
        f.value = S;
      },
      onTriggerEnter() {
        i.isOpenDelayed.value ? b() : v();
      },
      onTriggerLeave() {
        o.value ? P() : g();
      },
      onOpen: v,
      onClose: P,
      disableHoverableContent: o,
      disableClosingTrigger: s,
      disabled: l,
      ignoreNonKeyboardFocus: u
    }), (S, _) => (O(), _e(I(fd), null, {
      default: ue(() => [ke(S.$slots, "default", { open: I(c) })]),
      _: 3
    }));
  }
}), ly = sy, ay = /* @__PURE__ */ Ce({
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
    const n = e, r = t, i = Io(), o = Po(), { forwardRef: s, currentElement: l } = Qe(), a = D(() => {
      var c;
      return n.ariaLabel || ((c = l.value) == null ? void 0 : c.textContent);
    }), u = D(() => {
      const { ariaLabel: c, ...d } = n;
      return Qc(d, o.content.value ?? {}, {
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
    return Rt(() => {
      Zr(window, "scroll", (c) => {
        const d = c.target;
        d != null && d.contains(i.trigger.value) && i.onClose();
      }, { capture: !0 }), Zr(document, kd, i.onClose);
    }), (c, d) => (O(), _e(I(ld), {
      "as-child": "",
      "disable-outside-pointer-events": !1,
      onEscapeKeyDown: d[0] || (d[0] = (f) => r("escapeKeyDown", f)),
      onPointerDownOutside: d[1] || (d[1] = (f) => {
        var p;
        I(i).disableClosingTrigger.value && ((p = I(i).trigger.value) != null && p.contains(f.target)) && f.preventDefault(), r("pointerDownOutside", f);
      }),
      onFocusOutside: d[2] || (d[2] = gr(() => {
      }, ["prevent"])),
      onDismiss: d[3] || (d[3] = (f) => I(i).onClose())
    }, {
      default: ue(() => [Pe(I(wd), Xe({
        ref: I(s),
        "data-state": I(i).stateAttribute.value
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
        default: ue(() => [ke(c.$slots, "default"), Pe(I(cd), {
          id: I(i).contentId,
          role: "tooltip"
        }, {
          default: ue(() => [ft(he(a.value), 1)]),
          _: 1
        }, 8, ["id"])]),
        _: 3
      }, 16, ["data-state"])]),
      _: 3
    }));
  }
}), Ed = ay, uy = /* @__PURE__ */ Ce({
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
    const n = mo(e), { forwardRef: r, currentElement: i } = Qe(), { trigger: o, onClose: s } = Io(), l = Po(), { isPointerInTransit: a, onPointerExit: u } = k1(o, i);
    return l.isPointerInTransitRef = a, u(() => {
      s();
    }), Zr(i, "pointermove", (c) => {
      var p, h;
      const d = i.value;
      if (!d || c.pointerType === "touch") return;
      ((h = (p = d.ownerDocument).elementsFromPoint) == null ? void 0 : h.call(p, c.clientX, c.clientY).some((g) => {
        if (d.contains(g)) return !1;
        const v = g.closest("[data-grace-area-trigger]");
        return !!v && v !== o.value;
      })) && s();
    }), (c, d) => (O(), _e(Ed, Xe({ ref: I(r) }, I(n)), {
      default: ue(() => [ke(c.$slots, "default")]),
      _: 3
    }, 16));
  }
}), cy = uy, dy = /* @__PURE__ */ Ce({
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
    const n = e, r = t, i = Io(), o = nd(n, r), { forwardRef: s } = Qe();
    return (l, a) => (O(), _e(I(nl), { present: e.forceMount || I(i).open.value }, {
      default: ue(() => [(O(), _e(qs(I(i).disableHoverableContent.value ? Ed : cy), Xe({ ref: I(s) }, I(o)), {
        default: ue(() => [ke(l.$slots, "default")]),
        _: 3
      }, 16))]),
      _: 3
    }, 8, ["present"]));
  }
}), fy = dy, py = /* @__PURE__ */ Ce({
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
    return (n, r) => (O(), _e(I(ud), Bs(co(t)), {
      default: ue(() => [ke(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), my = py, hy = /* @__PURE__ */ Ce({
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
    const t = e, n = Io(), r = Po();
    n.contentId || (n.contentId = tl(void 0, "reka-tooltip-content"));
    const { forwardRef: i, currentElement: o } = Qe(), s = /* @__PURE__ */ ee(!1), l = /* @__PURE__ */ ee(!1), a = D(() => n.disabled.value ? {} : {
      click: g,
      focus: p,
      pointermove: d,
      pointerleave: f,
      pointerdown: c,
      blur: h
    });
    Ae(o, (v) => {
      n.onTriggerChange(v);
    }, { immediate: !0 });
    function u() {
      setTimeout(() => {
        s.value = !1;
      }, 1);
    }
    function c() {
      n.open && !n.disableClosingTrigger.value && n.onClose(), s.value = !0, document.addEventListener("pointerup", u, { once: !0 });
    }
    function d(v) {
      v.pointerType !== "touch" && !l.value && !r.isPointerInTransitRef.value && (n.onTriggerEnter(), l.value = !0);
    }
    function f() {
      n.onTriggerLeave(), l.value = !1;
    }
    function p(v) {
      var P, b;
      s.value || n.ignoreNonKeyboardFocus.value && !((b = (P = v.target).matches) != null && b.call(P, ":focus-visible")) || n.onOpen();
    }
    function h() {
      n.onClose();
    }
    function g() {
      n.disableClosingTrigger.value || n.onClose();
    }
    return (v, P) => (O(), _e(I(pd), {
      "as-child": "",
      reference: e.reference ?? I(o)
    }, {
      default: ue(() => [Pe(I(yt), Xe({
        ref: I(i),
        "aria-describedby": I(n).open.value ? I(n).contentId : void 0,
        "data-state": I(n).stateAttribute.value,
        as: e.as,
        "as-child": t.asChild,
        "data-grace-area-trigger": ""
      }, Sp(a.value)), {
        default: ue(() => [ke(v.$slots, "default")]),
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
}), gy = hy;
function Dd(e) {
  var t, n, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var i = e.length;
    for (t = 0; t < i; t++) e[t] && (n = Dd(e[t])) && (r && (r += " "), r += n);
  } else for (n in e) e[n] && (r && (r += " "), r += n);
  return r;
}
function yy() {
  for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Dd(e)) && (r && (r += " "), r += t);
  return r;
}
const vy = (e, t) => {
  const n = new Array(e.length + t.length);
  for (let r = 0; r < e.length; r++)
    n[r] = e[r];
  for (let r = 0; r < t.length; r++)
    n[e.length + r] = t[r];
  return n;
}, by = (e, t) => ({
  classGroupId: e,
  validator: t
}), Md = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
  nextPart: e,
  validators: t,
  classGroupId: n
}), Hi = "-", Ua = [], Py = "arbitrary..", Iy = (e) => {
  const t = Sy(e), {
    conflictingClassGroups: n,
    conflictingClassGroupModifiers: r
  } = e;
  return {
    getClassGroupId: (s) => {
      if (s.startsWith("[") && s.endsWith("]"))
        return _y(s);
      const l = s.split(Hi), a = l[0] === "" && l.length > 1 ? 1 : 0;
      return Od(l, a, t);
    },
    getConflictingClassGroupIds: (s, l) => {
      if (l) {
        const a = r[s], u = n[s];
        return a ? u ? vy(u, a) : a : u || Ua;
      }
      return n[s] || Ua;
    }
  };
}, Od = (e, t, n) => {
  if (e.length - t === 0)
    return n.classGroupId;
  const i = e[t], o = n.nextPart.get(i);
  if (o) {
    const u = Od(e, t + 1, o);
    if (u) return u;
  }
  const s = n.validators;
  if (s === null)
    return;
  const l = t === 0 ? e.join(Hi) : e.slice(t).join(Hi), a = s.length;
  for (let u = 0; u < a; u++) {
    const c = s[u];
    if (c.validator(l))
      return c.classGroupId;
  }
}, _y = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
  return r ? Py + r : void 0;
})(), Sy = (e) => {
  const {
    theme: t,
    classGroups: n
  } = e;
  return wy(n, t);
}, wy = (e, t) => {
  const n = Md();
  for (const r in e) {
    const i = e[r];
    dl(i, n, r, t);
  }
  return n;
}, dl = (e, t, n, r) => {
  const i = e.length;
  for (let o = 0; o < i; o++) {
    const s = e[o];
    xy(s, t, n, r);
  }
}, xy = (e, t, n, r) => {
  if (typeof e == "string") {
    Cy(e, t, n);
    return;
  }
  if (typeof e == "function") {
    Ay(e, t, n, r);
    return;
  }
  Ry(e, t, n, r);
}, Cy = (e, t, n) => {
  const r = e === "" ? t : Bd(t, e);
  r.classGroupId = n;
}, Ay = (e, t, n, r) => {
  if (Ty(e)) {
    dl(e(r), t, n, r);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(by(n, e));
}, Ry = (e, t, n, r) => {
  const i = Object.entries(e), o = i.length;
  for (let s = 0; s < o; s++) {
    const [l, a] = i[s];
    dl(a, Bd(t, l), n, r);
  }
}, Bd = (e, t) => {
  let n = e;
  const r = t.split(Hi), i = r.length;
  for (let o = 0; o < i; o++) {
    const s = r[o];
    let l = n.nextPart.get(s);
    l || (l = Md(), n.nextPart.set(s, l)), n = l;
  }
  return n;
}, Ty = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, ky = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null);
  const i = (o, s) => {
    n[o] = s, t++, t > e && (t = 0, r = n, n = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(o) {
      let s = n[o];
      if (s !== void 0)
        return s;
      if ((s = r[o]) !== void 0)
        return i(o, s), s;
    },
    set(o, s) {
      o in n ? n[o] = s : i(o, s);
    }
  };
}, Nr = "!", Ga = ":", Ey = [], La = (e, t, n, r, i) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: n,
  maybePostfixModifierPosition: r,
  isExternal: i
}), Dy = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: n
  } = e;
  let r = (i) => {
    const o = [];
    let s = 0, l = 0, a = 0, u;
    const c = i.length;
    for (let v = 0; v < c; v++) {
      const P = i[v];
      if (s === 0 && l === 0) {
        if (P === Ga) {
          o.push(i.slice(a, v)), a = v + 1;
          continue;
        }
        if (P === "/") {
          u = v;
          continue;
        }
      }
      if (P === "[") s++;
      else if (P === "]") s--;
      else if (P === "(") l++;
      else if (P === ")") l--;
      else if (P === "\\") v++;
      else if (P === '"' || P === "'")
        for (; ++v < c; ) {
          const b = i[v];
          if (b === "\\") v++;
          else if (b === P) break;
        }
    }
    const d = o.length === 0 ? i : i.slice(a);
    let f = d, p = !1;
    d.endsWith(Nr) ? (f = d.slice(0, -1), p = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      d.startsWith(Nr) && (f = d.slice(1), p = !0)
    );
    const h = p && d.startsWith(Nr) ? Nr.length : 0, g = u && u > a ? u - a - h : void 0;
    return La(o, p, f, g);
  };
  if (t) {
    const i = t + Ga, o = r;
    r = (s) => s.startsWith(i) ? o(s.slice(i.length)) : La(Ey, !1, s, void 0, !0);
  }
  if (n) {
    const i = r;
    r = (o) => n({
      className: o,
      parseClassName: i
    });
  }
  return r;
}, My = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.orderSensitiveModifiers.forEach((n, r) => {
    t.set(n, 1e6 + r);
  }), (n) => {
    const r = [];
    let i = [];
    for (let o = 0; o < n.length; o++) {
      const s = n[o], l = s[0] === "[", a = t.has(s);
      l || a ? (i.length > 0 && (i.sort(), r.push(...i), i = []), r.push(s)) : i.push(s);
    }
    return i.length > 0 && (i.sort(), r.push(...i)), r;
  };
}, Oy = (e) => ({
  cache: ky(e.cacheSize),
  parseClassName: Dy(e),
  sortModifiers: My(e),
  postfixLookupClassGroupIds: By(e),
  ...Iy(e)
}), By = (e) => {
  const t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
  if (n)
    for (let r = 0; r < n.length; r++)
      t[n[r]] = !0;
  return t;
}, Fy = /\s+/, Ny = (e, t) => {
  const {
    parseClassName: n,
    getClassGroupId: r,
    getConflictingClassGroupIds: i,
    sortModifiers: o,
    postfixLookupClassGroupIds: s
  } = t, l = [], a = e.trim().split(Fy);
  let u = "";
  for (let c = a.length - 1; c >= 0; c -= 1) {
    const d = a[c], {
      isExternal: f,
      modifiers: p,
      hasImportantModifier: h,
      baseClassName: g,
      maybePostfixModifierPosition: v
    } = n(d);
    if (f) {
      u = d + (u.length > 0 ? " " + u : u);
      continue;
    }
    let P = !!v, b;
    if (P) {
      const C = g.substring(0, v);
      b = r(C);
      const A = b && s[b] ? r(g) : void 0;
      A && A !== b && (b = A, P = !1);
    } else
      b = r(g);
    if (!b) {
      if (!P) {
        u = d + (u.length > 0 ? " " + u : u);
        continue;
      }
      if (b = r(g), !b) {
        u = d + (u.length > 0 ? " " + u : u);
        continue;
      }
      P = !1;
    }
    const S = p.length === 0 ? "" : p.length === 1 ? p[0] : o(p).join(":"), _ = h ? S + Nr : S, F = _ + b;
    if (l.indexOf(F) > -1)
      continue;
    l.push(F);
    const N = i(b, P);
    for (let C = 0; C < N.length; ++C) {
      const A = N[C];
      l.push(_ + A);
    }
    u = d + (u.length > 0 ? " " + u : u);
  }
  return u;
}, $y = (...e) => {
  let t = 0, n, r, i = "";
  for (; t < e.length; )
    (n = e[t++]) && (r = Fd(n)) && (i && (i += " "), i += r);
  return i;
}, Fd = (e) => {
  if (typeof e == "string")
    return e;
  let t, n = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (t = Fd(e[r])) && (n && (n += " "), n += t);
  return n;
}, Ha = (e, ...t) => {
  let n, r, i, o;
  const s = (a) => {
    const u = t.reduce((c, d) => d(c), e());
    return n = Oy(u), r = n.cache.get, i = n.cache.set, o = l, l(a);
  }, l = (a) => {
    const u = r(a);
    if (u)
      return u;
    const c = Ny(a, n);
    return i(a, c), c;
  };
  return o = s, (...a) => o($y(...a));
}, Uy = [], Ke = (e) => {
  const t = (n) => n[e] || Uy;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, Nd = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, $d = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Gy = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Ly = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Hy = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, Ud = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, Vy = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, qy = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, jy = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Pn = (e) => Gy.test(e), we = (e) => !!e && !Number.isNaN(Number(e)), Ht = (e) => !!e && Number.isInteger(Number(e)), Zo = (e) => e.endsWith("%") && we(e.slice(0, -1)), sn = (e) => Ly.test(e), Gd = () => !0, zy = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Hy.test(e) && !Ud.test(e)
), Wy = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  Vy.test(e) && !Ud.test(e)
), fl = () => !1, Xy = (e) => qy.test(e), Ky = (e) => jy.test(e), Yy = (e) => !oe(e) && !le(e), Zy = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Jy = (e) => yn(e, Vd, fl), oe = (e) => Nd.test(e), Un = (e) => yn(e, qd, zy), Qy = (e) => yn(e, jd, Wy), ev = (e) => yn(e, cv, we), tv = (e) => yn(e, Wd, Gd), nv = (e) => yn(e, zd, fl), rv = (e) => yn(e, Ld, fl), iv = (e) => yn(e, Hd, Ky), gi = (e) => yn(e, Xd, Xy), le = (e) => $d.test(e), lr = (e) => Bn(e, qd), ov = (e) => Bn(e, jd, !0), sv = (e) => Bn(e, zd), Va = (e) => Bn(e, Ld), lv = (e) => Bn(e, Vd), av = (e) => Bn(e, Hd), yi = (e) => Bn(e, Xd, !0), uv = (e) => Bn(e, Wd, !0), yn = (e, t, n) => {
  const r = Nd.exec(e);
  return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Bn = (e, t, n = !1) => {
  const r = $d.exec(e);
  return r ? r[1] ? t(r[1]) : n : !1;
}, Ld = (e) => e === "position" || e === "percentage", Hd = (e) => e === "image" || e === "url", Vd = (e) => e === "length" || e === "size" || e === "bg-size", qd = (e) => e === "length", jd = (e) => e !== "color", cv = (e) => e === "number", zd = (e) => e === "family-name", Wd = (e) => e === "number" || e === "weight", Xd = (e) => e === "shadow", qa = () => {
  const e = Ke("color"), t = Ke("font"), n = Ke("text"), r = Ke("font-weight"), i = Ke("tracking"), o = Ke("leading"), s = Ke("breakpoint"), l = Ke("container"), a = Ke("spacing"), u = Ke("radius"), c = Ke("shadow"), d = Ke("inset-shadow"), f = Ke("text-shadow"), p = Ke("drop-shadow"), h = Ke("blur"), g = Ke("perspective"), v = Ke("aspect"), P = Ke("ease"), b = Ke("animate"), S = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], _ = () => [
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
  ], F = () => [..._(), le, oe], N = () => ["auto", "hidden", "clip", "visible", "scroll"], C = () => ["auto", "contain", "none"], A = () => [le, oe, a], z = () => [Pn, "full", "auto", ...A()], R = () => [Ht, "none", "subgrid", le, oe], L = () => ["auto", {
    span: ["full", Ht, le, oe]
  }, Ht, le, oe], Z = () => [Ht, "auto", le, oe], te = () => ["auto", "min", "max", "fr", le, oe], me = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], M = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], H = () => ["auto", ...A()], x = () => [Pn, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...A()], q = () => [l, Pn, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...A()], pe = () => [Pn, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...A()], J = () => [e, le, oe], Se = () => [..._(), Va, rv, {
    position: [le, oe]
  }], de = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], ae = () => ["auto", "cover", "contain", lv, Jy, {
    size: [le, oe]
  }], xe = () => [Zo, lr, Un], ge = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    u,
    le,
    oe
  ], fe = () => ["", we, lr, Un], k = () => ["solid", "dashed", "dotted", "double"], j = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], U = () => [we, Zo, ov, Qy], ie = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    h,
    le,
    oe
  ], m = () => ["none", we, le, oe], y = () => ["none", we, le, oe], w = () => [we, le, oe], E = () => [Pn, "full", ...A()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [sn],
      breakpoint: [sn],
      color: [Gd],
      container: [sn],
      "drop-shadow": [sn],
      ease: ["in", "out", "in-out"],
      font: [Yy],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [sn],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [sn],
      shadow: [sn],
      spacing: ["px", we],
      text: [sn],
      "text-shadow": [sn],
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
        aspect: ["auto", "square", Pn, oe, le, v]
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
        "@container": ["", "normal", "size", le, oe]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [Zy],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [we, "auto", oe, le, l]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": S()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": S()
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
        object: F()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: N()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": N()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": N()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: C()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": C()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": C()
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
        z: [Ht, "auto", le, oe]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Pn, "full", "auto", l, ...A()]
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
        flex: [we, Pn, "auto", "initial", "none", le, oe]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", we, le, oe]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", we, le, oe]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Ht, "first", "last", "none", le, oe]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": R()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: L()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": Z()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": Z()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": R()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: L()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": Z()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": Z()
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
        "auto-cols": te()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": te()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: A()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": A()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": A()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...me(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...M(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...M()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...me()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...M(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...M(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": me()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...M(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...M()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: A()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: A()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: A()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: A()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: A()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: A()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: A()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: A()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: A()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: A()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: A()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: H()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: H()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: H()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: H()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: H()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: H()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: H()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: H()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: H()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: H()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: H()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": A()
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
        "space-y": A()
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
        size: x()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...q()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...q()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...q()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...pe()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...pe()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...pe()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [l, "screen", ...x()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          l,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...x()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          l,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [s]
          },
          ...x()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...x()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...x()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...x()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", n, lr, Un]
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
        font: [r, uv, tv]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Zo, oe]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [sv, nv, t]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [oe]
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
        tracking: [i, le, oe]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [we, "none", le, oe]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          o,
          ...A()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", le, oe]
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
        list: ["disc", "decimal", "none", le, oe]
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
        placeholder: J()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: J()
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
        decoration: [...k(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [we, "from-font", "auto", lr, Va, Un]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: J()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [we, "auto", le, oe]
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
        indent: A()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [Ht, le, oe]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", le, oe]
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
        content: ["none", le, oe]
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
        bg: Se()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: de()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: ae()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Ht, le, oe],
          radial: ["", le, oe],
          conic: ["", Ht, le, oe]
        }, av, iv]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: J()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: xe()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: xe()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: xe()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: J()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: J()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: J()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: ge()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": ge()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": ge()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": ge()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": ge()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": ge()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": ge()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": ge()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": ge()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": ge()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": ge()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": ge()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": ge()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": ge()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": ge()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: fe()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": fe()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": fe()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": fe()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": fe()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": fe()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": fe()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": fe()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": fe()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": fe()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": fe()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": fe()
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
        "divide-y": fe()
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
        border: [...k(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...k(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: J()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": J()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": J()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": J()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": J()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": J()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": J()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": J()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": J()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": J()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": J()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: J()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...k(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [we, le, oe]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", we, lr, Un]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: J()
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
          yi,
          gi
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: J()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", d, yi, gi]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": J()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: fe()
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
        ring: J()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [we, Un]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": J()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": fe()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": J()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", f, yi, gi]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": J()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [we, le, oe]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...j(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": j()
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
        "mask-linear": [we]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": U()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": U()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": J()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": J()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": U()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": U()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": J()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": J()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": U()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": U()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": J()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": J()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": U()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": U()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": J()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": J()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": U()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": U()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": J()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": J()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": U()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": U()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": J()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": J()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": U()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": U()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": J()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": J()
      }],
      "mask-image-radial": [{
        "mask-radial": [le, oe]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": U()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": U()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": J()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": J()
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
        "mask-radial-at": _()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [we]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": U()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": U()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": J()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": J()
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
        mask: Se()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: de()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: ae()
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
        mask: ["none", le, oe]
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
          le,
          oe
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: ie()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [we, le, oe]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [we, le, oe]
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
          yi,
          gi
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": J()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", we, le, oe]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [we, le, oe]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", we, le, oe]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [we, le, oe]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", we, le, oe]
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
          le,
          oe
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": ie()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [we, le, oe]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [we, le, oe]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", we, le, oe]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [we, le, oe]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", we, le, oe]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [we, le, oe]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [we, le, oe]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", we, le, oe]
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
        "border-spacing": A()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": A()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": A()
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", le, oe]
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
        duration: [we, "initial", le, oe]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", P, le, oe]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [we, le, oe]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", b, le, oe]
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
        perspective: [g, le, oe]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": F()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: m()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": m()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": m()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": m()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: y()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": y()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": y()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": y()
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
        skew: w()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": w()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": w()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [le, oe, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: F()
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
        translate: E()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": E()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": E()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": E()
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
        zoom: [Ht, le, oe]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: J()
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
        caret: J()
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", le, oe]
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
        "scrollbar-thumb": J()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": J()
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
        "scroll-m": A()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": A()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": A()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": A()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": A()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": A()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": A()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": A()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": A()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": A()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": A()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": A()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": A()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": A()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": A()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": A()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": A()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": A()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": A()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": A()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": A()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": A()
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
        "will-change": ["auto", "scroll", "contents", "transform", le, oe]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...J()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [we, lr, Un, ev]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...J()]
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
}, dv = (e, {
  cacheSize: t,
  prefix: n,
  experimentalParseClassName: r,
  extend: i = {},
  override: o = {}
}) => (dr(e, "cacheSize", t), dr(e, "prefix", n), dr(e, "experimentalParseClassName", r), vi(e.theme, o.theme), vi(e.classGroups, o.classGroups), vi(e.conflictingClassGroups, o.conflictingClassGroups), vi(e.conflictingClassGroupModifiers, o.conflictingClassGroupModifiers), dr(e, "postfixLookupClassGroups", o.postfixLookupClassGroups), dr(e, "orderSensitiveModifiers", o.orderSensitiveModifiers), bi(e.theme, i.theme), bi(e.classGroups, i.classGroups), bi(e.conflictingClassGroups, i.conflictingClassGroups), bi(e.conflictingClassGroupModifiers, i.conflictingClassGroupModifiers), ks(e, i, "postfixLookupClassGroups"), ks(e, i, "orderSensitiveModifiers"), e), dr = (e, t, n) => {
  n !== void 0 && (e[t] = n);
}, vi = (e, t) => {
  if (t)
    for (const n in t)
      dr(e, n, t[n]);
}, bi = (e, t) => {
  if (t)
    for (const n in t)
      ks(e, t, n);
}, ks = (e, t, n) => {
  const r = t[n];
  r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, fv = (e, ...t) => typeof e == "function" ? Ha(qa, e, ...t) : Ha(() => dv(qa(), e), ...t), pv = fv({ prefix: "ui" });
function Jo(...e) {
  return pv(yy(e));
}
const mv = { class: "ui:grid ui:min-w-0 ui:flex-1 ui:grid-cols-[minmax(0,1fr)] ui:text-left" }, ja = "__empty__", Kd = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const n = e, r = t, i = (a) => a === "" || a == null ? ja : a, o = /* @__PURE__ */ ee(!1), s = D(() => n.options.find((a) => a.value === (n.modelValue ?? "")));
    function l(a) {
      const u = a === ja ? "" : a;
      u !== (n.modelValue ?? "") && (r("update:modelValue", u), r("change", u));
    }
    return (a, u) => (O(), _e(I(_0), {
      open: o.value,
      "onUpdate:open": u[1] || (u[1] = (c) => o.value = c),
      "model-value": i(e.modelValue),
      disabled: e.disabled,
      "onUpdate:modelValue": l
    }, {
      default: ue(() => [
        Pe(I(Q0), Xe(a.$attrs, {
          "data-slot": "select-trigger",
          class: I(Jo)(
            "ui-select ui:inline-flex ui:h-9 ui:min-w-0 ui:max-w-full ui:items-center ui:justify-between ui:gap-2 ui:border ui:pr-2.5 ui:pl-3 ui:text-sm ui:whitespace-nowrap ui:outline-none ui:transition-[border-color,box-shadow]",
            "ui:disabled:cursor-not-allowed",
            n.class
          )
        }), {
          default: ue(() => [
            T("span", mv, [
              (O(!0), Y(be, null, Je(e.options, (c) => (O(), Y("span", {
                key: c.value,
                class: "ui:invisible ui:col-start-1 ui:row-start-1 ui:h-0 ui:truncate",
                "aria-hidden": "true"
              }, he(c.label), 1))), 128)),
              T("span", {
                class: je(["ui:col-start-1 ui:row-start-1 ui:truncate", { "ui:opacity-60": !s.value }])
              }, he(s.value ? s.value.label : e.placeholder), 3)
            ]),
            u[2] || (u[2] = T("svg", {
              class: "ui:size-4 ui:shrink-0 ui:opacity-55",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "aria-hidden": "true"
            }, [
              T("path", { d: "m6 9 6 6 6-6" })
            ], -1))
          ]),
          _: 1
        }, 16, ["class"]),
        Pe(I(z0), null, {
          default: ue(() => [
            Pe(I(N0), {
              "data-slot": "select-content",
              position: "popper",
              "side-offset": 6,
              "collision-padding": 8,
              class: je(I(Jo)(
                "ui:z-[200] ui:flex ui:max-h-[min(20rem,var(--reka-select-content-available-height))] ui:min-w-(--reka-select-trigger-width) ui:max-w-[min(32rem,calc(100vw-1rem))] ui:flex-col ui:overflow-hidden ui:border ui:text-sm"
              )),
              onKeydown: u[0] || (u[0] = Nm(gr((c) => o.value = !1, ["stop", "prevent"]), ["esc"]))
            }, {
              default: ue(() => [
                Pe(I(Z0), {
                  class: "ui:flex ui:h-6 ui:shrink-0 ui:items-center ui:justify-center ui:opacity-55",
                  "aria-hidden": "true"
                }, {
                  default: ue(() => [...u[3] || (u[3] = [
                    T("svg", {
                      class: "ui:size-4",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "aria-hidden": "true"
                    }, [
                      T("path", { d: "m18 15-6-6-6 6" })
                    ], -1)
                  ])]),
                  _: 1
                }),
                Pe(I(ty), { class: "ui:p-1" }, {
                  default: ue(() => [
                    (O(!0), Y(be, null, Je(e.options, (c) => (O(), _e(I(G0), {
                      key: c.value,
                      value: i(c.value),
                      disabled: c.disabled,
                      "data-slot": "select-item",
                      class: je(I(Jo)(
                        "ui:relative ui:flex ui:cursor-pointer ui:items-center ui:py-2 ui:pr-9 ui:pl-3 ui:leading-snug ui:outline-none ui:select-none ui:data-[state=checked]:font-semibold ui:data-[disabled]:cursor-default ui:data-[disabled]:opacity-45"
                      ))
                    }, {
                      default: ue(() => [
                        Pe(I(q0), null, {
                          default: ue(() => [
                            ft(he(c.label), 1)
                          ]),
                          _: 2
                        }, 1024),
                        Pe(I(H0), { class: "ui:absolute ui:right-3 ui:inline-flex" }, {
                          default: ue(() => [...u[4] || (u[4] = [
                            T("svg", {
                              class: "ui:size-4",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              "stroke-width": "2.4",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "aria-hidden": "true"
                            }, [
                              T("path", { d: "M20 6 9 17l-5-5" })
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
                Pe(I(K0), {
                  class: "ui:flex ui:h-6 ui:shrink-0 ui:items-center ui:justify-center ui:opacity-55",
                  "aria-hidden": "true"
                }, {
                  default: ue(() => [...u[5] || (u[5] = [
                    T("svg", {
                      class: "ui:size-4",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "aria-hidden": "true"
                    }, [
                      T("path", { d: "m6 9 6 6 6-6" })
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
}), hv = window.refineryModel, za = Object.entries(hv).flatMap(([e, t]) => Object.entries(t.nodes).filter(([, n]) => n.group).map(([n, r]) => ({
  plant: e,
  equipmentId: n,
  equipmentKey: `${e}_${n}`,
  name: r.name,
  tags: (r.sensors || []).map((i) => ({ tagId: i.id, label: i.name, unit: i.unit, value: 0 })),
  sensors: (r.sensors || []).map((i) => ({ sensorId: i.id, label: i.name }))
}))), pl = [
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
], Wa = 4, gv = 3500, yv = 12e3, Tn = /* @__PURE__ */ Et({ alarms: [], round: 0 });
let vr = null;
function Yd(e, t) {
  const [n, r, i] = pl[e];
  return {
    plant: n,
    alarm_id: `demo-${Tn.round}-${e + 1}`,
    equip_id: r,
    status: "OPENED",
    evidence: [i],
    occurred_at: new Date(t).toISOString(),
    last_hit_at: new Date(t + 4 * 6e4).toISOString(),
    cleared_at: null
  };
}
function Zd() {
  Tn.round++;
  const e = Date.now();
  Tn.alarms = pl.slice(0, Wa).map((t, n) => Yd(n, e - (Wa - n) * 6e4)), Jd();
}
function Jd() {
  clearTimeout(vr);
  const e = Tn.alarms.length;
  if (e >= pl.length) {
    vr = setTimeout(Zd, yv);
    return;
  }
  vr = setTimeout(() => {
    Tn.alarms = [...Tn.alarms, Yd(e, Date.now())], Jd();
  }, gv);
}
function vv() {
  vr || Zd();
}
function bv() {
  clearTimeout(vr), vr = null;
}
const Pv = () => [["CDU_P-8102A", 60], ["HOU_P-2101", 65]].map(([e, t], n) => ({
  alarm_id: `demo-h${n}`,
  equipment_id: e,
  handling_status: "IN_PROGRESS",
  updated_at: new Date(Date.now() - t * 6e4).toISOString()
}));
function Iv(e) {
  let t = 2166136261;
  for (const n of e) t = Math.imul(t ^ n.charCodeAt(0), 16777619);
  return () => (t = Math.imul(t ^ t >>> 15, 2246822507), t = Math.imul(t ^ t >>> 13, 3266489909), ((t ^= t >>> 16) >>> 0) / 4294967296);
}
function _v({ tag_id: e, start_at: t, end_at: n, max_points: r = 120 }) {
  const i = Iv(e), o = 1 + i() * 40, s = o * 22e-4, l = Date.parse(t + "+09:00"), a = Date.parse(n + "+09:00"), u = Date.now();
  return { points: Array.from({ length: r }, (d, f) => {
    const p = l + (a - l) * f / (r - 1);
    return { timestamp: p, mean: p > u ? null : o + (i() - 0.5) * 2 * s + (p > (l + a) / 2 ? s * 0.7 : 0) };
  }) };
}
const Sv = /* @__PURE__ */ Et({ snapshot: { equipment: za, datasetId: "demo" }, equipment: za, refreshError: "", panelOpen: !1, refresh() {
}, selectAlarmContext() {
} }), wv = () => Sv, xv = /* @__PURE__ */ Et({ alarms: [], resolved: {}, status: "ready", error: null, start() {
}, stop() {
}, refresh() {
} }), Cv = () => xv, Av = /* @__PURE__ */ Et({
  status: "ready",
  error: null,
  connection: "live",
  get alarms() {
    return Tn.alarms;
  },
  dashboard: {},
  traceCache: /* @__PURE__ */ new Map(),
  hasPlant: () => !0,
  activeCount: (e) => Tn.alarms.filter((t) => t.plant === e).length,
  start: vv,
  stop: bv
}), Qd = () => Av;
function Xa(e) {
  const t = Number.isInteger(e == null ? void 0 : e.status) ? e.status : 0, n = typeof (e == null ? void 0 : e.code) == "string" && /^[A-Z0-9_]+$/.test(e.code) ? e.code : "", r = n ? `오류 코드: ${n}` : "", i = (o, s, l, a) => ({ kind: o, title: s, message: l, canRetry: a, detail: r });
  return t === 401 ? i("unauthenticated", "로그인이 필요합니다.", "로그인이 만료되었습니다. 다시 로그인해 주세요.", !1) : t === 403 ? i("forbidden", "알람을 볼 권한이 없습니다.", "권한이 필요하면 관리자에게 문의해 주세요.", !1) : t === 404 ? i("disabled", "알람 연동이 켜져 있지 않습니다.", "서버에서 알람 수집 기능이 꺼져 있거나 아직 배포되지 않았습니다.", !0) : t === 503 || n === "ALARM_STORE_UNAVAILABLE" ? i("unavailable", "알람 저장소를 준비하고 있습니다.", "잠시 후 다시 시도해 주세요. 계속되면 관리자에게 알려 주세요.", !0) : !t && e ? i("network", "서버에 연결하지 못했습니다.", "네트워크 상태를 확인하고 다시 시도해 주세요.", !0) : i("unknown", "알람을 불러오지 못했습니다.", "잠시 후 다시 시도해 주세요.", !0);
}
const wi = {
  connecting: { label: "연결 중", tone: "pending" },
  live: { label: "실시간", tone: "live" },
  reconnecting: { label: "재연결 중", tone: "pending" },
  offline: { label: "연결 끊김", tone: "offline" }
}, Rv = (e) => Object.hasOwn(wi, e) ? wi[e] : wi.connecting, In = (e) => `${e.plant}/${e.alarm_id}`;
function Vi(e) {
  var l;
  const t = Array.isArray(e.setpoint_breaches) ? e.setpoint_breaches : [], r = (Array.isArray(e.evidence) ? e.evidence : []).map((a) => {
    var u;
    return typeof a == "string" ? (u = /^(?:setpoint|nelson):([^:]+):/.exec(a)) == null ? void 0 : u[1] : void 0;
  }), i = [e.tag_id, ...t.map((a) => a == null ? void 0 : a.tag_id), ...r].filter((a) => typeof a == "string" && a.trim()).map((a) => a.trim());
  if (i.length) return [...new Set(i)];
  const o = e.ml_assessment, s = (o == null ? void 0 : o.status) === "OK" && ((l = o.result) == null ? void 0 : l.anomaly) === !0 ? o.result.top_sensors : null;
  return Array.isArray(s) ? [...new Set(s.map((a) => a == null ? void 0 : a.tag).filter((a) => typeof a == "string" && a.trim()).map((a) => a.trim()))] : [];
}
const Ka = [
  "측정값 1개가 기준 평균에서 표준편차 3배(±3σ)를 벗어남",
  "연속 9개 측정값이 기준 평균의 같은 쪽에 머묾",
  "연속 6개 측정값이 계속 증가하거나 감소함",
  "연속 14개 측정값이 증가와 감소를 번갈아 보임",
  "최근 3개 중 2개 이상이 평균 같은 쪽의 2σ 경계를 넘음",
  "최근 5개 중 4개 이상이 평균 같은 쪽의 1σ 경계를 넘음",
  "연속 15개 측정값이 모두 평균 ±1σ 안에 머묾",
  "연속 8개 측정값이 평균 양쪽에 걸쳐 모두 ±1σ 밖에 있음"
], Ya = { 1: "1분 평균이 기준 평균에서 ±3σ를 벗어남", 2: "1분 평균 9개가 연속으로 기준 평균의 한쪽에 머묾", 3: "1분 평균 6개가 연속으로 상승 또는 하강" };
function Tv(e) {
  const t = String(e ?? "");
  let n = /^nelson:([^:]+):([\d,\s]+)$/.exec(t);
  if (n) {
    const r = n[2].split(",").map((i) => i.trim()).filter(Boolean);
    return `${n[1]} · ${r.map((i) => Ya[i] ? `${Ya[i]} (Nelson ${i}번)` : `Nelson ${i}번 규칙`).join(" / ")}`;
  }
  return n = /^setpoint:([^:]+):([^:]+):([^:]+)$/.exec(t), n && Object.hasOwn(Ft, n[2]) ? `${n[1]} · ${Ft[n[2]][0]} ${n[3] === "lower" ? "하한 미달" : "한계 초과"}` : (n = /^pca:.*:T2=([\d.]+):Q=([\d.]+)$/.exec(t), n ? `여러 센서를 함께 본 이상 패턴 (PCA T² ${Number(n[1]).toLocaleString("ko-KR")} · Q ${Number(n[2]).toLocaleString("ko-KR")})` : t);
}
const ef = (e) => Array.isArray(e == null ? void 0 : e.evidence) ? e.evidence.map(Tv) : [];
function tf(e) {
  return zn(e) ? zn(e) : Number.isInteger(e.priority_score) ? ef(e)[0] || "AE 이상 탐지" : Number.isInteger(e.rule) && e.rule >= 1 && e.rule <= Ka.length ? Ka[e.rule - 1] : "";
}
const Za = { hi: "높음", lo: "낮음" }, kv = (e) => Object.hasOwn(Za, e) ? Za[e] : "", _o = (e) => Number.isInteger(e) && e >= 1 && e <= 8 ? `규칙 ${e}` : "", nf = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Seoul",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23"
});
function xi(e) {
  if (!e) return "";
  const t = new Date(e);
  if (Number.isNaN(t.getTime())) return "";
  const n = Object.fromEntries(nf.formatToParts(t).map(({ type: r, value: i }) => [r, i]));
  return `${n.month}-${n.day} ${n.hour}:${n.minute}`;
}
new Intl.DateTimeFormat("en-GB", { ...nf.resolvedOptions(), year: "numeric", hourCycle: "h23" });
const Ev = (e) => Number.isInteger(e) && e >= 0 && e <= 100;
function Jn(e) {
  return Ev(e.matrix_score) ? { value: e.matrix_score, isNew: !0 } : Number.isInteger(e.priority_score) ? { value: e.priority_score, isNew: !1 } : null;
}
function Dv(e, t) {
  const n = Jn(e), r = Jn(t);
  return !n || !r ? !n - !r : r.isNew - n.isNew || r.value - n.value;
}
const Mv = (e) => e.some((t) => {
  var n;
  return (n = Jn(t)) == null ? void 0 : n.isNew;
}) && e.some((t) => {
  var n;
  return ((n = Jn(t)) == null ? void 0 : n.isNew) === !1;
}), Ov = /* @__PURE__ */ new Map([["HIGH", "High"], ["MEDIUM", "Medium"], ["LOW", "Low"]]), Ja = (e) => Ov.get(e.priority) ?? "미분류", rf = /* @__PURE__ */ new Map([[3, "상"], [2, "중"], [1, "하"]]), Bv = (e) => rf.get(e.severity) ?? "", Fv = /^(?:(?:대응\s*)?여유\s*시간|트립까지 남은 시간|분 평균 상승 위협 없음$|트립 쪽으로 오르는 추세 없음$)/, Nv = (e) => typeof e == "string" ? e.split(/\s+·\s+/).map((t) => t.trim()).filter((t) => t && !Fv.test(t)) : [], zn = (e) => Nv(e.reason).join(" · ").replace(/(^|·\s*)S([123])(?=\s*·|$)/g, (t, n, r) => `${n}심각도 ${rf.get(Number(r))}`), Ft = { soft: ["경고", 1], alarm: ["경보", 2], trip: ["정지", 3] };
function ml(e) {
  const t = (Array.isArray(e.setpoint_breaches) ? e.setpoint_breaches : []).filter((n) => (n == null ? void 0 : n.tag_id) && Ft[n.level]);
  return t.find((n) => n.tag_id === e.breach_tag) ?? [...t].sort((n, r) => Ft[r.level][1] - Ft[n.level][1])[0];
}
const $v = { 1: "평소 범위를 벗어남", 2: "평소보다 한쪽으로 치우침", 3: "연속 상승 또는 하강" };
function Uv(e, t, { plain: n = !1 } = {}) {
  var d, f, p, h, g;
  const r = (v) => String(v ?? "").trim().toLowerCase() === String(t).toLowerCase(), i = Array.isArray(e.evidence) ? e.evidence.map(String) : [], o = i.map((v) => /^setpoint:([^:]+):([^:]+):([^:]+)$/.exec(v)).filter(Boolean).map(([, v, P, b]) => ({ tag_id: v, level: P, direction: b })), s = [...Array.isArray(e.setpoint_breaches) ? e.setpoint_breaches : [], ...o].filter((v) => v && r(v.tag_id) && Object.hasOwn(Ft, v.level)).sort((v, P) => Ft[P.level][1] - Ft[v.level][1])[0], l = [...new Set(i.map((v) => /^nelson:([^:]+):([\d,\s]+)$/.exec(v)).filter((v) => v && r(v[1])).flatMap((v) => v[2].split(",").map((P) => P.trim()).filter(Boolean)))].sort(), a = (s == null ? void 0 : s.direction) === "lower", u = n ? a ? "기준보다 낮음" : "기준보다 높음" : a ? "하한 미달" : "한계 초과", c = [
    s && `${Ft[s.level][0]} ${u}`,
    l.length && (n ? [...new Set(l.map((v) => $v[v] || "평소와 다른 패턴"))].join(" · ") : `Nelson ${l.join("·")}번`)
  ].filter(Boolean);
  if (c.length) return c.join(" · ");
  if (n) {
    const v = e.ml_assessment;
    return (v == null ? void 0 : v.status) === "OK" && ((d = v.result) == null ? void 0 : d.anomaly) === !0 && ((f = v.result.top_sensors) != null && f.some((P) => r(P == null ? void 0 : P.tag))) ? "설비 전체 패턴 변화에 기여" : "";
  }
  return r(e.tag_id) ? _o(e.rule) || (i.some((v) => v.startsWith("pca:")) ? "PCA 이상 패턴" : "") : (g = (h = (p = e.ml_assessment) == null ? void 0 : p.result) == null ? void 0 : h.top_sensors) != null && g.some((v) => r(v == null ? void 0 : v.tag)) ? "PCA 기여 센서" : "";
}
function Gv(e) {
  const t = ml(e);
  if (t) return { tag: t.tag_id, text: `${Ft[t.level][0]} ${t.direction === "lower" ? "하한 미달" : "한계 초과"}` };
  const n = Array.isArray(e.evidence) ? e.evidence : [];
  if (!Bv(e) && zn(e)) return { tag: "", text: zn(e) };
  const r = n.map((l) => {
    var a;
    return (a = /^nelson:([^:]+):/.exec(l)) == null ? void 0 : a[1];
  }).find(Boolean);
  if (r) return { tag: r, text: "Nelson 이상 패턴" };
  if (n.some((l) => String(l).startsWith("pca:"))) return { tag: "", text: "PCA 이상 패턴" };
  const i = zn(e) || (n.length ? tf(e) : ""), [o, ...s] = i.split(" · ");
  return s.length && Vi(e).includes(o) ? { tag: o, text: s.join(" · ") } : { tag: "", text: i };
}
function Lv(e) {
  const { tag: t, text: n } = Gv(e);
  return [t, n].filter(Boolean).join(" ");
}
function Hv(e) {
  const t = e ? e.split(" | ") : [];
  return t.every((n, r) => n.startsWith(`${r + 1}. `)) ? t.map((n, r) => n.slice(`${r + 1}. `.length)) : [e];
}
function Vv(e) {
  var c, d;
  const t = (f) => typeof f == "string" ? Js(f.trim()) : "", n = !e.summary_status || e.summary_status === "DONE", r = e.cause, i = n ? t(r == null ? void 0 : r.summary) || t(e.summary) : "", o = n ? t(r == null ? void 0 : r.detail) || t(r) : "", s = ml(e), l = Array.isArray(e.evidence) ? e.evidence.filter((f) => typeof f == "string") : [], a = new Set(l.flatMap((f) => {
    var p;
    return ((p = /^nelson:[^:]+:([\d,\s]+)$/.exec(f)) == null ? void 0 : p[1].split(",").map((h) => h.trim()).filter(Boolean)) || [];
  }));
  _o(e.rule) && a.add(String(e.rule));
  const u = l.some((f) => f.startsWith("pca:")) || ((c = e.ml_assessment) == null ? void 0 : c.status) === "OK" && ((d = e.ml_assessment.result) == null ? void 0 : d.anomaly) === !0;
  return {
    title: n ? t(r == null ? void 0 : r.title) : "",
    summary: i,
    summaryItems: Hv(i),
    detail: o === i ? "" : o,
    suspectedCause: n ? t(r == null ? void 0 : r.suspected_cause) : "",
    recommendation: n ? t(r == null ? void 0 : r.recommendation) : "",
    limit: s ? `${Ft[s.level][0]} ${s.direction === "lower" ? "하한 미달" : "상한 초과"}` : "",
    methods: [
      ...s || l.some((f) => f.startsWith("setpoint:")) ? ["Setpoint"] : [],
      ...[...a].sort((f, p) => Number(f) - Number(p)).map((f) => `Nelson Rule ${f}`),
      ...u ? ["PCA T²", "PCA Q"] : []
    ]
  };
}
function Qa(e) {
  const t = Vv(e);
  return t.summary ? t.summaryItems.join(" · ") : ml(e) ? Lv(e) : ef(e).find(Boolean) || zn(e) || (_o(e.rule) ? tf(e) : "") || "탐지 사유를 아직 받지 못했습니다.";
}
const eu = (e) => String(e ?? "").trim().toLowerCase(), fr = (e, t) => `${eu(e)}/${eu(t)}`, Qo = (e) => {
  const t = new Date(e).getTime();
  return Number.isFinite(t) ? t : null;
};
function qv(e, t, n) {
  const r = /* @__PURE__ */ new Map();
  for (const i of n ? t : []) {
    const o = fr(i.plant, i.equip_id);
    r.has(o) || r.set(o, []), r.get(o).push(i);
  }
  return e.map((i) => {
    const o = (r.get(fr(i.plant, i.equipmentId)) || []).slice().sort((a, u) => (Qo(a.occurred_at) ?? 0) - (Qo(u.occurred_at) ?? 0)), s = (i.tags || []).filter((a) => a.value == null).length, l = o.length ? "ALARM" : s ? "MISSING" : "CLEAR";
    return { eq: i, open: o, missing: s, state: l, oldestAt: o.length ? Qo(o[0].occurred_at) : null, latest: o[o.length - 1] || null };
  });
}
function jv(e, t) {
  const n = Array.from(t, (o) => ({ key: o, side: "", utility: !0 })), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  for (let o = 0; o < n.length; o++) {
    const { key: s, side: l, utility: a } = n[o], u = JSON.stringify([s, l, a]);
    if (!r.has(u)) {
      r.add(u);
      for (const [c, [d, f, p, h]] of ((e == null ? void 0 : e.edges) ?? []).entries()) {
        if (d !== s || s === "HX" && l && p !== l) continue;
        const g = h === "process";
        !g && !a || (i.add(c), n.push({ key: f, side: f === "HX" ? p : "", utility: !g }));
      }
    }
  }
  return i;
}
const of = ["HIGH", "MEDIUM", "LOW"], qi = (e) => of.includes(e == null ? void 0 : e.priority), zv = (e) => [...e].sort((t, n) => !qi(t.alarm) - !qi(n.alarm)), Wv = (e, t) => qi(e) ? String((t == null ? void 0 : t.value) ?? "—") : "00", Xv = (e) => `+${Math.min(e, 99)}`, Kv = { HIGH: "경보", MEDIUM: "중간", LOW: "낮음" };
function Yv(e) {
  if (!(e != null && e.length)) return;
  const t = of.find((n) => e.some((r) => r.priority === n));
  return t ? Kv[t] : "미분류";
}
const Es = {
  status: async () => ({}),
  dashboard: async () => ({ equipment: [] }),
  equipment: async () => ({ items: [] }),
  tags: async () => ({ items: [] }),
  series: async (e) => _v(e),
  trendAnalysis: async () => ({})
}, tu = (e) => new Date(e + 9 * 36e5).toISOString().slice(0, 19);
function Ds(e, t = []) {
  for (const n of e) {
    const r = t.find((o) => o.tagId === n);
    if (r) return r;
    const i = t.filter((o) => typeof o.tagId == "string" && o.tagId.trim().toLowerCase() === n.toLowerCase());
    if (i.length === 1) return i[0];
  }
  return null;
}
async function Zv(e, t, n) {
  const r = (f) => String(f ?? "").trim().toLowerCase(), i = r(e.plant), o = r(e.equip_id);
  if (!i || !o || !n.length) return [];
  const s = (f) => r(f == null ? void 0 : f.plant) === i && [f == null ? void 0 : f.equipmentId, f == null ? void 0 : f.equipmentKey, f == null ? void 0 : f.displayEquipmentId].some((p) => r(p) === o), l = !!(t != null && t.equipmentKey && s(t));
  let a = l ? t.equipmentKey : null;
  if (!a) {
    const { items: f } = await Es.equipment(), p = f.filter((h) => h.status === "COMPLETE" && h.equipmentKey && s(h));
    if (p.length !== 1) return [];
    a = p[0].equipmentKey;
  }
  const u = (f) => l ? Ds([f], t.tags) : null;
  let c = [];
  if (n.some((f) => !u(f)))
    try {
      c = (await Es.tags(a)).items;
    } catch (f) {
      if (!n.some(u)) throw f;
    }
  const d = n.map((f) => u(f) || Ds([f], c)).filter(Boolean);
  return [...new Map(d.map((f) => [f.tagId, f])).values()].map((f) => ({ equipmentKey: a, tag: f }));
}
const Jv = [
  { key: "NONE", label: "미확인" },
  { key: "PROGRESS", label: "조치 중" },
  { key: "DONE", label: "보고서 완료" },
  { key: "IGNORED", label: "무시" }
], nu = (e) => {
  var t;
  return ((t = Jv.find((n) => n.key === e)) == null ? void 0 : t.label) ?? "";
}, ru = (e, t) => String(e ?? "").trim().toLowerCase() === String(t ?? "").trim().toLowerCase(), Qv = (e, t) => t.find((n) => ru(n.plant, e.plant) && [n.displayEquipmentId, n.equipmentId].some((r) => r && ru(r, e.equip_id))), sf = {
  vibration: /진동|vibration/i,
  pressure: /압력|pressure/i,
  temperature: /온도|temp/i,
  current: /전류|current/i,
  flow: /유량|flow/i,
  speed: /회전\s*속도|회전수|speed|rpm/i,
  volt: /전압|voltage/i
};
function eb(e, t) {
  var n, r;
  return !!((r = sf[t]) != null && r.test([e == null ? void 0 : e.label, (n = e == null ? void 0 : e.metadata) == null ? void 0 : n.signal, e == null ? void 0 : e.sensorId].filter(Boolean).join(" ")));
}
function tb(e, t, n) {
  if (!Object.hasOwn(sf, n)) return !0;
  const r = Qv(e, t);
  return Vi(e).some((i) => {
    var o;
    return eb(
      ((o = r == null ? void 0 : r.sensors) == null ? void 0 : o.find((s) => s.sensorId.toLowerCase() === i.toLowerCase())) || { sensorId: i },
      n
    );
  });
}
function nb(e, t) {
  const n = t[0];
  if (!n) return `${e}에 표시된 알람이 없습니다.`;
  const r = Jn(n);
  return `${e}에 ${t.length}건이 표시되어 있습니다. 목록 첫 항목은 ${String(n.plant).toUpperCase()} ${n.equip_id}${r ? ` (${r.value}점)` : ""}입니다.`;
}
const es = 7, rb = async () => Pv();
function iu(e) {
  const t = (r) => "P-" + e + r, n = (r, i) => r + "-" + e + i;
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
const ar = [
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
  { id: "RHDS", name: "상압잔사유 수첨탈황", icon: "exchanger", paths: iu("31") },
  { id: "VRDS", name: "감압잔사유 수첨탈황", icon: "box", paths: iu("41") }
], ib = {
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
}, lf = "dashboard.plant";
function ob(e) {
  try {
    const t = localStorage.getItem(lf);
    return e.includes(t) ? t : "";
  } catch {
    return "";
  }
}
function sb(e) {
  try {
    localStorage.setItem(lf, e);
  } catch (t) {
    console.warn("[dashboard] plant save failed", { error_type: t.name });
  }
}
function lb(e, t) {
  const n = (i) => String(i.plant ?? "").toUpperCase(), r = e.filter((i) => t.includes(n(i))).sort((i, o) => Dv(i, o) || t.indexOf(n(i)) - t.indexOf(n(o)))[0];
  return r ? n(r) : "";
}
const ab = (e, t) => {
  var n, r;
  return (r = t ?? ((n = globalThis.window) == null ? void 0 : n.refineryModel)) == null ? void 0 : r[String(e || "").toUpperCase()];
}, ou = (e) => ({
  [`UG-${e}-03`]: ["RX", "SP"],
  // 수첨탈황 반응: 반응기 → 고압 분리(혼합기는 두지 않고 앞뒤 배관만 보인다)
  [`UG-${e}-04`]: ["HX", "HT"],
  // 반응 가열: 원료·반응 유출물 열교환 → 가열로
  [`UG-${e}-06`]: ["FR"]
  // 생성물 분별: 분별탑
}), ub = {
  "UG-RFCC-02": ["RX", "REG"],
  "UG-RFCC-03": ["FR"],
  "UG-RFCC-04": ["GR"],
  "UG-CDU-01": ["DS"],
  "UG-CDU-02": ["HX", "HT"],
  "UG-CDU-03": ["AT", "DR"],
  ...ou("RHDS"),
  ...ou("VRDS"),
  "UG-HOU-01": ["FEED"],
  "UG-HOU-02": ["H2"],
  "UG-HOU-03": ["HX", "FURN", "REACT", "AIRC"],
  "UG-HOU-04": ["SEP", "LUBE", "PURGE"],
  "UG-HOU-05": ["STRIP", "FRAC", "PRODUCT", "GAS"]
}, cb = (e, t) => {
  var n;
  return ((n = ab(e, t)) == null ? void 0 : n.unit_groups) ?? [];
}, db = [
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
db.map(([e, t, n, r, i], o) => ({
  id: `DEMO-CASE-${String(o + 1).padStart(3, "0")}`,
  title: e,
  cause: e,
  precursor: t,
  maintenance: n,
  equipmentId: `DEMO-EQ-${o + 1}`,
  equipmentName: o % 2 ? "비교 압축기 B" : "비교 압축기 A",
  at: `2015-08-${String(3 + o).padStart(2, "0")} 09:00`,
  comp: o === 0 || o === 2 ? "베어링" : "점검 대상 부품",
  similarity: i,
  similarityReason: o === 0 ? "진동 점진 상승·온도 증가·소음 패턴 유사" : t,
  similarityDetails: "MVP 화면 시연용 사전 설정 비교 점수이며 실제 검색 정확도가 아닙니다.",
  steps: [r, "현재 설비의 운전 조건과 사례의 차이 확인", "확인 결과에 따라 정비·관찰 여부 판단"],
  url: `/demo-documents/DEMO-CASE-${String(o + 1).padStart(3, "0")}.md`,
  mode: "mock"
}));
const su = "2015-09-02T12:00", fb = (e) => {
  const t = new Date(e), n = (r) => String(r).padStart(2, "0");
  return `${t.getFullYear()}-${n(t.getMonth() + 1)}-${n(t.getDate())}T${n(t.getHours())}:${n(t.getMinutes())}`;
}, pb = (e = 7) => ({ start: fb(new Date(su).getTime() - Math.round(e * 864e5)), end: su }), af = { "EQ-001": { displayEquipmentId: "C-2100", alias: "2호기 압축기", aliases: ["C-2100", "C2100", "2호기 압축기", "2호기압축기", "HCP-001"] } }, mb = /* @__PURE__ */ new Map(), hb = (e) => String(e).replace(/[-\s]/g, "").toLowerCase(), gb = (e) => {
  var t;
  return mb.get(hb(e)) || ((t = Object.entries(af).find(([, n]) => n.aliases.some((r) => r.replace(/[-\s]/g, "").toLowerCase() === String(e).replace(/[-\s]/g, "").toLowerCase()))) == null ? void 0 : t[0]) || e;
}, yb = (e) => {
  var t;
  return ((t = af[gb(e)]) == null ? void 0 : t.displayEquipmentId) || e;
}, vb = (e, t, n = pb()) => `/trend?${new URLSearchParams({ equip_id: yb(e), sensor: t, start: n.start, end: n.end })}`, bb = ["width", "height"], Pb = ["d"], ts = {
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
    return (n, r) => (O(), Y("svg", {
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
      T("path", {
        d: t[e.name] || t.spark
      }, null, 8, Pb)
    ], 8, bb));
  }
}, So = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [r, i] of t)
    n[r] = i;
  return n;
}, Ib = { class: "trace-panel" }, _b = {
  key: 0,
  class: "trace-tags"
}, Sb = { class: "trace-picker" }, wb = ["disabled"], xb = ["disabled"], Cb = { key: 1 }, Ab = {
  key: 2,
  class: "trace-reason"
}, Rb = { class: "trace-actions" }, Tb = { key: 1 }, kb = {
  key: 0,
  class: "trace-unit"
}, Eb = { class: "trace-field" }, Db = ["aria-label"], Mb = ["width"], Ob = ["id"], Bb = ["d", "fill"], Fb = ["d"], Nb = { key: 1 }, Mr = 15 * 6e4, $b = {
  __name: "AlarmTrace",
  props: { alarm: Object, equipment: Object, dataset: String },
  setup(e) {
    const t = e, n = Ii(), r = D(() => Vi(t.alarm)), i = D(() => r.value.length > 0 && !Vi({ ...t.alarm, ml_assessment: null }).length), o = D(() => r.value.map((R) => {
      var L, Z;
      return (Z = Ds([R], (L = t.equipment) == null ? void 0 : L.tags)) == null ? void 0 : Z.tagId;
    }).filter(Boolean)), s = /* @__PURE__ */ ee([]), l = /* @__PURE__ */ ee(""), { traceCache: a } = Qd(), u = D(() => Date.parse(t.alarm.occurred_at)), c = D(() => Number.isFinite(u.value) ? {
      start: tu(u.value - Mr),
      end: tu(u.value + Mr)
    } : null), d = (R) => R && c.value && o.value.includes(R.tag.tagId) ? vb(R.equipmentKey, R.tag.tagId, c.value) : null, f = D(() => s.value.length > 1), p = /* @__PURE__ */ ee("");
    Ae(() => t.alarm.alarm_id, () => {
      p.value = "";
    });
    const h = D(() => {
      const R = new Set(s.value.map((L) => L.sensor.tag.tagId.toLowerCase()));
      return s.value.length ? r.value.filter((L) => !R.has(L.toLowerCase())) : [];
    }), g = D(() => {
      const L = Date.parse(t.alarm.last_hit_at) - u.value;
      return !Number.isFinite(L) || L <= 0 ? null : {
        width: Math.min(L / Mr, 1) * 300,
        label: `이상 감지 구간 ${xi(t.alarm.occurred_at)} ~ ${xi(t.alarm.last_hit_at)} KST`
      };
    });
    Ae([
      () => t.alarm.plant,
      () => t.alarm.equip_id,
      () => {
        var R;
        return (R = t.equipment) == null ? void 0 : R.equipmentKey;
      },
      () => t.dataset,
      () => JSON.stringify(o.value),
      () => JSON.stringify(r.value),
      u
    ], async (R, L, Z) => {
      var J;
      let te = !0;
      Z(() => {
        te = !1;
      });
      const me = JSON.stringify([t.alarm.plant, t.alarm.equip_id, (J = t.equipment) == null ? void 0 : J.equipmentKey, t.dataset, r.value, u.value]), M = a.get(me);
      if (s.value = (M == null ? void 0 : M.rows) ?? [], l.value = "", !r.value.length) {
        l.value = "이 알람에 개별 센서 태그 근거가 없습니다.";
        return;
      }
      const H = c.value;
      if (!H) {
        l.value = "알람 발생 시각을 확인할 수 없습니다.";
        return;
      }
      const x = u.value - Mr;
      M || (l.value = "센서 태그 확인 중");
      let q;
      try {
        q = await Zv(t.alarm, t.equipment, r.value);
      } catch {
        te && (l.value = "설비 센서 자료를 불러오지 못했습니다.");
        return;
      }
      if (!te) return;
      if (!q.length) {
        s.value = [], l.value = `센서 카탈로그에서 ${t.alarm.equip_id}의 알람 태그(${r.value.join(", ")})를 찾지 못했습니다.`;
        return;
      }
      l.value = "", M || (s.value = q.map((Se) => ({ sensor: Se, samples: [], message: "측정값 조회 중" })));
      const pe = await Promise.all(q.map(async (Se, de) => {
        let ae;
        try {
          const ge = (await Es.series({
            equipment_key: Se.equipmentKey,
            tag_id: Se.tag.tagId,
            start_at: H.start,
            end_at: H.end,
            aggregation: "time_bucket",
            max_points: 120
          })).points.map((fe) => ({ x: (fe.timestamp - x) / (2 * Mr), y: fe.mean }));
          ae = { sensor: Se, samples: ge, message: ge.some((fe) => Number.isFinite(fe.y)) ? "" : "해당 시간대의 측정값이 없습니다." };
        } catch {
          ae = { sensor: Se, samples: [], message: "측정값을 불러오지 못했습니다." };
        }
        return te && (!ae.message || !M) && (s.value = s.value.map((xe, ge) => ge === de ? ae : xe)), ae;
      }));
      te && pe.every((Se) => !Se.message) && (s.value = pe, a.set(me, { rows: pe }), a.size > 50 && a.delete(a.keys().next().value));
    }, { immediate: !0 });
    function v(R) {
      const L = R.map((q) => q.y).filter(Number.isFinite);
      let Z = [0, 1];
      if (L.length) {
        const q = Math.min(...L), pe = Math.max(...L), J = (pe - q || Math.abs(q) * 0.01 || 1) * 0.12;
        Z = [q - J, pe + J];
        const Se = Math.max(Math.abs(q), Math.abs(pe)) >= 1e3 ? 0.4 : 4e-3;
        Z[1] - Z[0] < Se && (Z = [(q + pe - Se) / 2, (q + pe + Se) / 2]);
      }
      const te = [[]];
      for (const q of R) {
        if (!Number.isFinite(q.y)) {
          te.at(-1).length && te.push([]);
          continue;
        }
        te.at(-1).push([(q.x * 600).toFixed(2), (100 - 100 * (q.y - Z[0]) / (Z[1] - Z[0])).toFixed(2)]);
      }
      const me = te.filter((q) => q.length), M = me.map((q) => "M" + q.map((pe) => pe.join(" ")).join(" L")).join(" "), H = me.map((q) => `M${q[0][0]} 100 L${q.map((pe) => pe.join(" ")).join(" L")} L${q.at(-1)[0]} 100Z`).join(" "), x = me.length ? { left: me.at(-1).at(-1)[0] / 6 + "%", top: me.at(-1).at(-1)[1] + "%" } : null;
      return { bounds: Z, line: M, area: H, end: x };
    }
    const P = D(() => (s.value.length ? s.value : [{ sensor: null, samples: [], message: l.value }]).map((R) => {
      var Z, te;
      const L = ((Z = R.sensor) == null ? void 0 : Z.tag.tagId) || r.value[0] || t.alarm.equip_id;
      return { ...R, ...v(R.samples), tagId: L, unit: ((te = R.sensor) == null ? void 0 : te.tag.unit) || "", detection: Uv(t.alarm, L), trend: d(R.sensor) };
    })), b = (R, [L, Z]) => {
      const te = Math.max(Math.abs(L), Math.abs(Z)) >= 1e3 ? 1 : 3, me = Math.min(te, Math.max(0, Math.ceil(-Math.log10((Z - L) / 2 || 1))));
      return R.toLocaleString("ko-KR", { minimumFractionDigits: me, maximumFractionDigits: me });
    }, S = D(() => P.value.find((R) => R.tagId === p.value) || P.value[0]), _ = D(() => P.value.indexOf(S.value));
    function F(R) {
      const L = P.value[_.value + R];
      L && (p.value = L.tagId);
    }
    const N = D(() => f.value ? "" : [_o(t.alarm.rule), kv(t.alarm.direction)].filter(Boolean).join(" · ") || (i.value ? "PCA 기여 센서" : "")), C = /* @__PURE__ */ new Set(["여유시간 추정 불가", "분 평균 상승 위협 없음"]), A = D(() => zn(t.alarm).split(" · ").filter((R) => R && !C.has(R))), z = /* @__PURE__ */ ee(!1);
    return Ae(() => t.alarm.alarm_id, () => {
      z.value = !1;
    }), (R, L) => (O(), Y("section", Ib, [
      T("header", null, [
        T("div", null, [
          f.value ? (O(), Y("div", _b, [
            T("div", Sb, [
              T("button", {
                type: "button",
                class: "trace-step",
                "aria-label": "이전 태그",
                disabled: _.value === 0,
                onClick: L[0] || (L[0] = (Z) => F(-1))
              }, [
                Pe(ts, {
                  name: "chevron",
                  size: 15,
                  class: "prev"
                })
              ], 8, wb),
              Pe(I(Kd), {
                "model-value": S.value.tagId,
                "aria-label": `알람 태그 선택 (${P.value.length}개)`,
                options: P.value.map((Z) => ({ value: Z.tagId, label: [Z.tagId, Z.detection].filter(Boolean).join(" · ") })),
                "onUpdate:modelValue": L[1] || (L[1] = (Z) => p.value = Z)
              }, null, 8, ["model-value", "aria-label", "options"]),
              T("button", {
                type: "button",
                class: "trace-step",
                "aria-label": "다음 태그",
                disabled: _.value === P.value.length - 1,
                onClick: L[2] || (L[2] = (Z) => F(1))
              }, [
                Pe(ts, {
                  name: "chevron",
                  size: 15
                })
              ], 8, xb)
            ])
          ])) : (O(), Y("h2", Cb, he(S.value.tagId), 1)),
          h.value.length ? (O(), Y("p", Ab, "센서 자료가 없는 태그: " + he(h.value.join(", ")), 1)) : Oe("", !0)
        ]),
        T("div", Rb, [
          A.value.length ? (O(), _e(I(iy), {
            key: 0,
            "delay-duration": 120
          }, {
            default: ue(() => [
              Pe(I(ly), {
                open: z.value,
                "onUpdate:open": L[4] || (L[4] = (Z) => z.value = Z),
                "disable-closing-trigger": ""
              }, {
                default: ue(() => [
                  Pe(I(gy), { "as-child": "" }, {
                    default: ue(() => [
                      T("button", {
                        type: "button",
                        class: "trace-summary",
                        onClick: L[3] || (L[3] = (Z) => z.value = !0)
                      }, [
                        Pe(ts, {
                          name: "info",
                          size: 13,
                          "aria-hidden": "true"
                        }),
                        L[5] || (L[5] = ft("요약 보기", -1))
                      ])
                    ]),
                    _: 1
                  }),
                  Pe(I(my), null, {
                    default: ue(() => [
                      Pe(I(fy), {
                        class: "trace-tip",
                        side: "bottom",
                        align: "end",
                        "side-offset": 6,
                        "collision-padding": 12
                      }, {
                        default: ue(() => [
                          L[6] || (L[6] = T("b", null, "판정 사유", -1)),
                          T("ul", null, [
                            (O(!0), Y(be, null, Je(A.value, (Z, te) => (O(), Y("li", { key: te }, he(Z), 1))), 128))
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
          })) : Oe("", !0),
          N.value ? (O(), Y("span", Tb, he(N.value), 1)) : Oe("", !0),
          S.value.trend ? (O(), _e(I(Is), {
            key: 2,
            to: S.value.trend,
            class: "trace-trend"
          }, {
            default: ue(() => [...L[7] || (L[7] = [
              ft("트렌드 보기 ", -1),
              T("i", { "aria-hidden": "true" }, "↗", -1)
            ])]),
            _: 1
          }, 8, ["to"])) : Oe("", !0)
        ])
      ]),
      (O(), _e(qs(S.value.trend ? I(Is) : "div"), Xe({
        class: ["trace-plot", { "has-unit": S.value.unit }]
      }, S.value.trend ? { to: S.value.trend, "aria-label": S.value.tagId + " 트렌드 열기" } : {}), {
        default: ue(() => {
          var Z;
          return [
            S.value.unit ? (O(), Y("p", kb, [
              T("span", null, he(I(Js)(S.value.unit)), 1)
            ])) : Oe("", !0),
            T("aside", null, [
              T("span", null, he(b(S.value.bounds[1], S.value.bounds)), 1),
              T("span", null, he(b((S.value.bounds[1] + S.value.bounds[0]) / 2, S.value.bounds)), 1),
              T("span", null, he(b(S.value.bounds[0], S.value.bounds)), 1)
            ]),
            T("div", Eb, [
              (O(), Y("svg", {
                viewBox: "0 0 600 100",
                preserveAspectRatio: "none",
                role: "img",
                "aria-label": [S.value.tagId + " 알람 발생 전후 센서 추이", (Z = g.value) == null ? void 0 : Z.label].filter(Boolean).join(", ")
              }, [
                g.value ? (O(), Y("rect", {
                  key: 0,
                  x: "300",
                  y: "0",
                  width: g.value.width,
                  height: "100",
                  fill: "light-dark(#0d0d10, #fff)",
                  "fill-opacity": ".05"
                }, [
                  T("title", null, he(g.value.label), 1)
                ], 8, Mb)) : Oe("", !0),
                T("defs", null, [
                  T("linearGradient", {
                    id: I(n),
                    x1: "0",
                    y1: "0",
                    x2: "0",
                    y2: "1"
                  }, [...L[8] || (L[8] = [
                    T("stop", {
                      offset: "0",
                      "stop-color": "#2f6fed",
                      "stop-opacity": ".16"
                    }, null, -1),
                    T("stop", {
                      offset: "1",
                      "stop-color": "#2f6fed",
                      "stop-opacity": "0"
                    }, null, -1)
                  ])], 8, Ob)
                ]),
                L[9] || (L[9] = T("path", {
                  d: "M0 1H600 M0 50H600 M0 99H600",
                  stroke: "light-dark(rgba(0, 0, 0, .04), rgba(255,255,255,.05))",
                  fill: "none",
                  "vector-effect": "non-scaling-stroke"
                }, null, -1)),
                T("path", {
                  d: S.value.area,
                  fill: `url(#${I(n)})`,
                  stroke: "none"
                }, null, 8, Bb),
                L[10] || (L[10] = T("path", {
                  d: "M300 0V100",
                  stroke: "light-dark(rgba(0, 0, 0, .32), rgba(255,255,255,.45))",
                  "stroke-width": "1",
                  "stroke-dasharray": "3 3",
                  "vector-effect": "non-scaling-stroke"
                }, null, -1)),
                T("path", {
                  d: S.value.line,
                  stroke: "#2f6fed",
                  "stroke-width": "1.75",
                  "stroke-linejoin": "round",
                  "stroke-linecap": "round",
                  "vector-effect": "non-scaling-stroke",
                  fill: "none"
                }, null, 8, Fb)
              ], 8, Db)),
              S.value.end ? (O(), Y("i", {
                key: 0,
                class: "trace-end",
                style: kt(S.value.end),
                "aria-hidden": "true"
              }, null, 4)) : Oe("", !0),
              S.value.message ? (O(), Y("b", Nb, he(S.value.message), 1)) : Oe("", !0)
            ])
          ];
        }),
        _: 1
      }, 16, ["class"])),
      T("footer", null, [
        L[11] || (L[11] = T("span", null, "–15분", -1)),
        T("strong", null, he(I(xi)(e.alarm.occurred_at)) + " 발생 · KST", 1),
        L[12] || (L[12] = T("span", null, "+15분", -1))
      ])
    ]));
  }
}, Ub = /* @__PURE__ */ So($b, [["__scopeId", "data-v-4abb21f7"]]);
function lu(e) {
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
const Gb = {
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
  RHDS: lu("31"),
  VRDS: lu("41")
}, Lb = { FEED: "중질유 원료", H2: "보충 수소", PURGE: "퍼지 가스", GAS: "오프가스", PRODUCT: "분별 제품", AIRC: "연소 공기", LUBE: "윤활유 탱크", MIX: "혼합기", MX: "혼합기", HX: "열교환기", FURN: "가열로", HT: "가열로" }, Hb = {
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
}, Vb = (e, t) => e === "LUBE" ? "reservoir" : ["DS", "SP", "SEP", "DR"].includes(e) ? "drum" : t, et = { cy: 8, r: 13, nozzle: 16, half: 5, bottom: 24 }, au = /* @__PURE__ */ new Set(["BL", "FN", "MT", "exchanger"]), Pi = { tower: (e) => e.w / 2, vessel: () => 12, drum: (e) => e.h / 2 };
function uu(e, t, n, r) {
  const i = Math.abs(n) - (t - r);
  return i > 0 ? e - r + Math.sqrt(Math.max(0, r * r - i * i)) : e;
}
const uf = (e) => [...String(e)].reduce((t, n) => t + (/[가-힣]/.test(n) ? 11 : 7), 0);
function cu(e, t) {
  const [n, r] = t.split("@"), i = e.w / 2, o = e.h / 2;
  if (e.kind === "PM") {
    if (n === "t" || n === "b")
      return { x: r ? Number(r) : e.x, y: e.y + (n === "t" ? -et.half : et.bottom), dx: 0, dy: n === "t" ? -1 : 1 };
    const d = n === "l" ? -1 : 1, f = r ? Number(r) : e.y, h = d === (e.mirrored ? -1 : 1) ? et.nozzle : Math.sqrt(Math.max(0, et.r ** 2 - (f - e.y - et.cy) ** 2));
    return { x: e.x + d * h, y: f, dx: d, dy: 0 };
  }
  if (n === "l" || n === "r") {
    const d = n === "l" ? -1 : 1, f = r ? Number(r) : e.y, p = au.has(e.kind) ? Math.sqrt(Math.max(0, i * i - (f - e.y) ** 2)) : Pi[e.kind] ? uu(i, o, f - e.y, Math.min(Pi[e.kind](e), i, o)) : i;
    return { x: e.x + d * p, y: f, dx: d, dy: 0 };
  }
  const s = n === "t" ? -1 : 1, l = r ? Number(r) : e.x, a = (l - e.x + i) / e.w, u = e.kind === "CC" ? 8 * a : e.kind === "EX" || e.kind === "ST" ? 6 * (1 - a) : 0, c = au.has(e.kind) ? Math.sqrt(Math.max(0, o * o - (l - e.x) ** 2)) : Pi[e.kind] ? uu(o, i, l - e.x, Math.min(Pi[e.kind](e), i, o)) : o - u;
  return { x: l, y: e.y + s * c, dx: 0, dy: s };
}
function qb({ x: e, y: t, name: n, anchor: r, textScale: i = 1 }, o) {
  const s = uf(n) * i, l = r === "end" ? e - s : r === "middle" ? e - s / 2 : e;
  return o === "t" ? { x: e, y: t - 9, dx: 0, dy: -1 } : o === "b" ? { x: e, y: t + 9, dx: 0, dy: 1 } : o === "l" ? { x: l - 4, y: t, dx: -1, dy: 0 } : { x: l + s + 4, y: t, dx: 1, dy: 0 };
}
function jb(e, t, n) {
  let r = [];
  return n !== void 0 ? r = [{ x: e.x, y: n }, { x: t.x, y: n }] : e.dx && t.dy ? r = [{ x: t.x, y: e.y }] : e.dy && t.dx ? r = [{ x: e.x, y: t.y }] : e.dx && Math.abs(e.y - t.y) > 0.5 ? r = [{ x: (e.x + t.x) / 2, y: e.y }, { x: (e.x + t.x) / 2, y: t.y }] : e.dy && Math.abs(e.x - t.x) > 0.5 && (r = [{ x: e.x, y: (e.y + t.y) / 2 }, { x: t.x, y: (e.y + t.y) / 2 }]), [e, ...r, t];
}
const du = (e) => e.map((t, n) => `${n ? "L" : "M"}${Math.round(t.x * 10) / 10} ${Math.round(t.y * 10) / 10}`).join(" "), zb = { class: "pfd-shape" }, Wb = ["x", "y", "width", "height", "rx"], Xb = ["d"], Kb = ["x", "y", "width", "height"], Yb = ["d"], Zb = ["x", "y", "width", "height", "rx"], Jb = ["d"], Qb = ["d"], e2 = ["d"], t2 = ["r"], n2 = ["d"], r2 = ["x", "y", "width", "height"], i2 = ["d"], o2 = ["x", "y", "width", "height"], s2 = ["d"], l2 = ["transform"], a2 = ["d"], u2 = ["d"], c2 = ["cy", "r"], d2 = ["d"], f2 = ["cy"], p2 = ["d"], m2 = ["x", "y", "width", "height"], h2 = ["d"], g2 = ["d"], y2 = {
  key: 0,
  d: "M-5 -9V9M3 -10V10"
}, v2 = ["r"], b2 = ["transform", "d"], P2 = ["r"], I2 = ["x", "y", "width", "height"], _2 = ["x", "y", "width", "height"], S2 = {
  __name: "PfdShape",
  props: { kind: { type: String, required: !0 }, w: { type: Number, required: !0 }, h: { type: Number, required: !0 }, mirrored: Boolean, floors: { type: Number, default: 5 } },
  setup(e) {
    const t = e, n = D(() => t.w / 2), r = D(() => t.h / 2), i = D(() => Array.from({ length: t.floors }, (o, s) => -r.value + n.value + (t.h - t.w) * s / (t.floors - 1)));
    return (o, s) => (O(), Y("g", zb, [
      e.kind === "tower" ? (O(), Y(be, { key: 0 }, [
        T("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: n.value
        }, null, 8, Wb),
        T("path", {
          d: i.value.map((l) => `M${-n.value} ${l}H${n.value}`).join("")
        }, null, 8, Xb)
      ], 64)) : e.kind === "vessel" ? (O(), Y(be, { key: 1 }, [
        T("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: "12"
        }, null, 8, Kb),
        T("path", {
          d: `M${-n.value} ${-r.value + 14}H${n.value}M${-n.value} ${r.value - 14}H${n.value}M${-n.value} ${-r.value + 14}L${n.value} ${r.value - 14}`
        }, null, 8, Yb)
      ], 64)) : e.kind === "drum" ? (O(), Y(be, { key: 2 }, [
        T("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: r.value
        }, null, 8, Zb),
        T("path", {
          d: `M${-n.value + r.value} ${-r.value}V${r.value}M${n.value - r.value} ${-r.value}V${r.value}`
        }, null, 8, Jb)
      ], 64)) : e.kind === "heater" ? (O(), Y(be, { key: 3 }, [
        T("path", {
          class: "body",
          d: `M${-n.value} ${r.value}V-6L-7 ${-r.value}H7L${n.value} -6V${r.value}Z`
        }, null, 8, Qb),
        T("path", {
          d: `M${-n.value} 5H-11L-6 -3L0 13L6 -3L11 5H${n.value}`
        }, null, 8, e2)
      ], 64)) : e.kind === "exchanger" ? (O(), Y(be, { key: 4 }, [
        T("circle", {
          class: "body",
          r: n.value
        }, null, 8, t2),
        T("path", {
          d: `M${-n.value} 0H-8L-4 -8L4 8L8 0H${n.value}`
        }, null, 8, n2)
      ], 64)) : e.kind === "box" ? (O(), Y(be, { key: 5 }, [
        T("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: "4"
        }, null, 8, r2),
        T("path", {
          d: `M${2 - n.value} ${2 - r.value}L${n.value - 2} ${r.value - 2}M${n.value - 2} ${2 - r.value}L${2 - n.value} ${r.value - 2}`
        }, null, 8, i2)
      ], 64)) : e.kind === "reservoir" ? (O(), Y(be, { key: 6 }, [
        T("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: "3"
        }, null, 8, o2),
        T("path", {
          d: `M${-n.value} 2q4 -4 8 0t8 0t8 0t8 0`
        }, null, 8, s2)
      ], 64)) : e.kind === "PM" ? (O(), Y("g", {
        key: 7,
        transform: e.mirrored ? "scale(-1 1)" : void 0
      }, [
        T("path", {
          class: "body",
          d: `M-6 ${I(et).cy + 10}L-11 ${I(et).bottom}H11L6 ${I(et).cy + 10}Z`
        }, null, 8, a2),
        T("path", {
          class: "body",
          d: `M0 ${-I(et).half}H${I(et).nozzle}V${I(et).half}H0Z`
        }, null, 8, u2),
        T("circle", {
          class: "body",
          cy: I(et).cy,
          r: I(et).r
        }, null, 8, c2),
        T("path", {
          class: "join",
          d: `M1 ${-I(et).half}H10`
        }, null, 8, d2),
        T("circle", {
          class: "mark",
          cy: I(et).cy,
          r: "3.5"
        }, null, 8, f2)
      ], 8, l2)) : e.kind === "CC" ? (O(), Y("path", {
        key: 8,
        class: "body",
        d: `M${-n.value} ${-r.value}L${n.value} ${-r.value + 8}V${r.value - 8}L${-n.value} ${r.value}Z`
      }, null, 8, p2)) : e.kind === "RC" ? (O(), Y(be, { key: 9 }, [
        T("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: "2"
        }, null, 8, m2),
        T("path", {
          d: `M-2 ${-r.value + 3}V${r.value - 3}M-2 0H${n.value - 3}`
        }, null, 8, h2)
      ], 64)) : e.kind === "EX" || e.kind === "ST" ? (O(), Y(be, { key: 10 }, [
        T("path", {
          class: "body",
          d: `M${-n.value} ${-r.value + 6}L${n.value} ${-r.value}V${r.value}L${-n.value} ${r.value - 6}Z`
        }, null, 8, g2),
        e.kind === "ST" ? (O(), Y("path", y2)) : Oe("", !0)
      ], 64)) : e.kind === "BL" || e.kind === "FN" ? (O(), Y(be, { key: 11 }, [
        T("circle", {
          class: "body",
          r: n.value
        }, null, 8, v2),
        s[0] || (s[0] = T("circle", {
          r: 3,
          class: "mark"
        }, null, -1)),
        (O(), Y(be, null, Je([0, 120, 240], (l) => T("path", {
          key: l,
          transform: `rotate(${l})`,
          d: `M0 -3C-7 -5 -6 ${-n.value + 3} 0 ${-n.value + 3}C4 -9 3 -6 0 -3`
        }, null, 8, b2)), 64))
      ], 64)) : e.kind === "MT" ? (O(), Y(be, { key: 12 }, [
        T("circle", {
          class: "body",
          r: n.value
        }, null, 8, P2),
        s[1] || (s[1] = T("path", { d: "M-5.5 5V-5L0 1L5.5 -5V5" }, null, -1))
      ], 64)) : e.kind === "GB" ? (O(), Y(be, { key: 13 }, [
        T("rect", {
          class: "body",
          x: -n.value,
          y: -r.value,
          width: e.w,
          height: e.h,
          rx: "3"
        }, null, 8, I2),
        s[2] || (s[2] = T("circle", {
          cx: "-4",
          cy: "0",
          r: "5"
        }, null, -1)),
        s[3] || (s[3] = T("circle", {
          cx: "6",
          cy: "0",
          r: "3.5"
        }, null, -1))
      ], 64)) : (O(), Y("rect", {
        key: 14,
        class: "body",
        x: -n.value,
        y: -r.value,
        width: e.w,
        height: e.h,
        rx: "3"
      }, null, 8, _2))
    ]));
  }
}, fu = /* @__PURE__ */ So(S2, [["__scopeId", "data-v-aaa95764"]]), w2 = ["viewBox", "aria-label"], x2 = ["id"], C2 = { "aria-hidden": "true" }, A2 = ["data-severity", "onAnimationend"], R2 = ["d"], T2 = ["d"], k2 = ["d", "marker-end"], E2 = ["d"], D2 = ["d"], M2 = ["d", "marker-end"], O2 = ["x", "y", "text-anchor"], B2 = ["data-severity", "title", "aria-label"], F2 = ["x", "y", "text-anchor"], N2 = ["x", "y", "width", "height"], $2 = ["x", "y", "text-anchor"], U2 = {
  key: 0,
  class: "pfd-badge"
}, G2 = ["cx", "cy"], L2 = ["x", "y"], H2 = {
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
    const t = e, n = jc(), r = D(() => Gb[t.plant]), i = (M) => M.kind === "PM" ? { up: et.half, down: et.bottom } : { up: M.h / 2, down: M.h / 2 };
    function o(M, H = "b") {
      const x = M.w / 2, { up: q, down: pe } = i(M), [J, Se, de] = Array.isArray(H) ? H : H === "t" ? [0, -q - 8, "middle"] : H === "l" ? [-x - 8, 4, "end"] : H === "r" ? [x + 8, 4, "start"] : [0, pe + 15, "middle"];
      return { x: M.x + J, y: M.y + Se, anchor: de };
    }
    const s = (M) => M.kind === "PM" ? { x: M.x + 14, y: M.y + 17 } : { x: M.x + M.w / 2, y: M.y + i(M).down - (M.kind === "GB" ? -1.5 : 4) };
    function l(M, H) {
      const x = H.x - M.x, q = H.y - M.y;
      return Math.abs(x) >= Math.abs(q) ? x >= 0 ? ["r", "l"] : ["l", "r"] : q >= 0 ? ["b", "t"] : ["t", "b"];
    }
    const a = (M, H) => M.terminal ? qb(M, H[0]) : cu(M, H);
    function u(M, H) {
      const x = Object.entries(r.value.nodes).filter(([de]) => t.topology.nodes[de]).map(([de, [ae, xe, ge, fe]]) => {
        const k = t.topology.nodes[de], j = Vb(de, k.kind), U = Lb[de] || t.label(de), ie = ae * M, m = xe * H;
        if (j === "terminal") return { id: de, kind: j, x: ie, y: m, w: 0, h: 0, terminal: !0, anchor: fe || "start", name: U, textScale: r.value.textScale };
        const [y, w] = Hb[j] || [32, 30], E = !!k.group, B = j === "PM" && Object.entries(r.value.edges).some(([K, [V, se]]) => {
          const [ne, ce] = K.split(">");
          return ne === de && V.startsWith("l") || ce === de && se.startsWith("r");
        }), G = j === "tower" || j === "vessel", W = Math.max(3, Math.round((ge || w) / 24)), Q = { id: de, kind: j, x: ie, y: m, w: y, h: (ge || w) * (G ? H : 1), floors: W, name: U, rotating: E, mirrored: B, text: E ? de : U };
        return { ...Q, at: o(Q, fe) };
      }), q = new Map(x.map((de) => [de.id, de])), pe = (de, ae) => de.replace(/^([lrtb])@(.+)$/, (xe, ge, fe) => ge === "l" || ge === "r" ? `${ge}@${fe * H}` : `${ge}@${q.get(ae).x + (fe - r.value.nodes[ae][0])}`), J = t.topology.edges.map(([de, ae, , xe], ge) => {
        const fe = q.get(de), k = q.get(ae);
        if (!fe || !k) return null;
        const j = de + ">" + ae, [U, ie, m] = r.value.edges[j] || l(fe, k), y = a(fe, pe(U, de));
        k.terminal && y.dx === 0 && (k.x = y.x);
        const w = jb(y, a(k, pe(ie, ae)), m === void 0 ? m : m * H);
        return { key: j + ge, id: j, points: w, d: du(w), shaft: xe === "drives" };
      }).filter(Boolean), Se = (r.value.streams || []).filter(([, de]) => q.has(de)).map(([de, ae, xe, ge, fe = 22], k) => {
        const j = cu(q.get(ae), xe), U = { x: j.x + j.dx * fe, y: j.y + j.dy * fe }, ie = j.dx < 0 ? "end" : j.dx > 0 ? "start" : "middle", m = { x: U.x + j.dx * 4, y: U.y + (j.dy < 0 ? -5 : j.dy > 0 ? 12 : 4) };
        return { key: k, id: ae, way: ge, name: de, anchor: ie, at: m, d: du(ge === "in" ? [U, j] : [j, U]), points: [j, U] };
      });
      return { nodes: x, edges: J, streams: Se };
    }
    function c({ nodes: M, edges: H, streams: x }) {
      const q = [], pe = [], J = (ae, xe) => {
        q.push(ae), pe.push(xe);
      }, Se = r.value.textScale || 1, de = (ae, xe, ge, fe) => {
        const k = uf(fe) * Se, j = ge === "end" ? ae - k : ge === "middle" ? ae - k / 2 : ae;
        J(j, xe - 9 * Se), J(j + k, xe + 3 * Se);
      };
      for (const ae of M) {
        if (ae.terminal) {
          de(ae.x, ae.y + 4, ae.anchor, ae.name);
          continue;
        }
        const { up: xe, down: ge } = i(ae);
        if (J(ae.x - ae.w / 2 - 4, ae.y - xe - 4), J(ae.x + ae.w / 2 + 4, ae.y + ge + 4), ae.rotating && t.alarmCount(ae.id)) {
          const fe = s(ae);
          J(fe.x - 9, fe.y - 9), J(fe.x + 9, fe.y + 9);
        }
        de(ae.at.x, ae.at.y, ae.at.anchor, ae.text);
      }
      for (const ae of [...H, ...x]) for (const xe of ae.points) J(xe.x, xe.y);
      for (const ae of x) de(ae.at.x, ae.at.y, ae.anchor, ae.name);
      return q.length ? { x: Math.min(...q), y: Math.min(...pe), w: Math.max(...q) - Math.min(...q), h: Math.max(...pe) - Math.min(...pe) } : { x: 0, y: 0, w: 100, h: 100 };
    }
    const d = /* @__PURE__ */ ee(null), f = /* @__PURE__ */ ee(0);
    let p;
    Rt(() => {
      !window.ResizeObserver || !d.value || (p = new ResizeObserver(([M]) => {
        const { width: H, height: x } = M.contentRect;
        H && x && (f.value = H / x);
      }), p.observe(d.value.parentElement));
    }), Xn(() => p == null ? void 0 : p.disconnect());
    const h = D(() => {
      if (!f.value) return [1, 1];
      const M = c(u(1, 1)), H = (x) => Math.min(1.5, Math.max(1, x));
      return [H(f.value * M.h / M.w), H(M.w / f.value / M.h)];
    }), g = D(() => u(...h.value)), v = D(() => {
      const M = c(g.value), H = 4;
      return `${M.x - H} ${M.y - H} ${M.w + H * 2} ${M.h + H * 2}`;
    }), P = D(() => {
      if (t.group) {
        const H = /* @__PURE__ */ new Set([...t.group, ...t.groupExtra]);
        return { nodes: H, edges: new Set(t.topology.edges.filter(([x, q]) => H.has(x) || H.has(q)).map(([x, q]) => x + ">" + q)) };
      }
      if (!t.route) return null;
      const M = t.route;
      return { nodes: new Set(M), edges: new Set(M.slice(1).map((H, x) => M[x] + ">" + H)) };
    }), b = D(() => g.value.nodes), S = D(() => g.value.edges.map((M) => {
      const [H, x] = M.id.split(">");
      return { ...M, state: t.flowState(H, x), dim: !!(P.value && !P.value.edges.has(M.id)) };
    })), _ = D(() => g.value.streams.map((M) => {
      const H = M.way === "out" ? t.nodeState(M.id) : "";
      return { ...M, state: H === "outlet" || H === "downstream" ? H : "stream", dim: !!(P.value && !P.value.nodes.has(M.id)) };
    })), F = (M) => !!(P.value && !P.value.nodes.has(M)), N = D(() => b.value.some((M) => M.rotating && t.alarmCount(M.id))), C = (M) => t.ready && !M.shaft && (N.value ? ["outlet", "downstream"] : ["normal", "stream"]).includes(M.state), A = D(() => t.ready ? { plant: t.plant, byId: Object.fromEntries(b.value.filter((M) => M.rotating).map((M) => [M.id, t.alarmCount(M.id)])) } : null), z = /* @__PURE__ */ ee(/* @__PURE__ */ new Set());
    Ae(A, (M, H) => {
      if (!M || !H || M.plant !== H.plant) {
        z.value = /* @__PURE__ */ new Set();
        return;
      }
      const x = Object.keys(M.byId).filter((q) => M.byId[q] > (H.byId[q] || 0));
      x.length && (z.value = /* @__PURE__ */ new Set([...z.value, ...x]));
    });
    const R = (M) => {
      z.value = new Set([...z.value].filter((H) => H !== M));
    }, L = (M) => n.push(t.link(M)), Z = (M) => {
      const H = M.rotating ? t.alarmCount(M.id) : 0;
      return `${M.id} · ${M.name}` + (H ? `
활성 알람 ${H}건` : "");
    }, te = /* @__PURE__ */ ee(""), me = (M) => M.rotating ? {
      role: "link",
      tabindex: 0,
      "aria-label": `${M.id} ${M.name}${t.alarmCount(M.id) ? ` 활성 알람 ${t.alarmCount(M.id)}건` : ""}, 3D view`,
      onClick: () => L(M.id),
      onKeydown: (H) => {
        H.key === "Enter" && (H.preventDefault(), L(M.id));
      },
      onPointerenter: () => {
        te.value = M.id;
      },
      onPointerleave: () => {
        te.value = "";
      },
      onFocus: () => {
        te.value = M.id;
      },
      onBlur: () => {
        te.value = "";
      }
    } : {};
    return (M, H) => (O(), Y("svg", {
      ref_key: "svg",
      ref: d,
      class: "pfd",
      style: kt({ "--pfd-text": r.value.textScale || 1 }),
      viewBox: v.value,
      preserveAspectRatio: "xMidYMid meet",
      role: "group",
      "aria-label": `${e.plant} 공정 흐름도`
    }, [
      T("defs", null, [
        (O(), Y(be, null, Je(["normal", "outlet", "downstream", "unknown", "stream"], (x) => T("marker", {
          id: `pfd-arrow-${x}`,
          key: x,
          viewBox: "0 0 10 10",
          refX: "9.5",
          refY: "5",
          markerUnits: "userSpaceOnUse",
          markerWidth: "7",
          markerHeight: "7",
          orient: "auto"
        }, [
          T("path", {
            d: "M0 1.5L10 5L0 8.5z",
            class: je(`pfd-arrow ${x}`)
          }, null, 2)
        ], 8, x2)), 64))
      ]),
      T("g", C2, [
        (O(!0), Y(be, null, Je(b.value.filter((x) => x.rotating), (x) => (O(), Y("g", {
          key: x.id,
          class: je(["pfd-halo", { active: te.value === x.id, fresh: z.value.has(x.id), dim: F(x.id) }]),
          "data-severity": e.severity(x.id),
          onAnimationend: (q) => R(x.id)
        }, [
          Pe(fu, {
            kind: x.kind,
            w: x.w,
            h: x.h,
            mirrored: x.mirrored,
            transform: `translate(${x.x} ${x.y})`
          }, null, 8, ["kind", "w", "h", "mirrored", "transform"])
        ], 42, A2))), 128))
      ]),
      T("g", null, [
        (O(!0), Y(be, null, Je(S.value, (x) => (O(), Y("g", {
          key: x.key,
          class: je(["pfd-pipe", { dim: x.dim }])
        }, [
          T("path", {
            d: x.d,
            class: je(["pfd-line", x.state])
          }, null, 10, R2),
          C(x) ? (O(), Y("path", {
            key: 0,
            d: x.d,
            class: je(["pfd-flow", x.state]),
            "aria-hidden": "true"
          }, null, 10, T2)) : Oe("", !0),
          x.shaft ? Oe("", !0) : (O(), Y("path", {
            key: 1,
            d: x.d,
            class: "pfd-tip",
            "marker-end": `url(#pfd-arrow-${x.state})`
          }, null, 8, k2))
        ], 2))), 128)),
        (O(!0), Y(be, null, Je(_.value, (x) => (O(), Y("g", {
          key: x.key,
          class: je(["pfd-stream pfd-pipe", { dim: x.dim }])
        }, [
          T("path", {
            d: x.d,
            class: je(["pfd-line", x.state])
          }, null, 10, E2),
          C(x) ? (O(), Y("path", {
            key: 0,
            d: x.d,
            class: je(["pfd-flow", x.state]),
            "aria-hidden": "true"
          }, null, 10, D2)) : Oe("", !0),
          T("path", {
            d: x.d,
            class: "pfd-tip",
            "marker-end": `url(#pfd-arrow-${x.state})`
          }, null, 8, M2),
          T("text", {
            x: x.at.x,
            y: x.at.y,
            "text-anchor": x.anchor
          }, he(x.name), 9, O2)
        ], 2))), 128))
      ]),
      (O(!0), Y(be, null, Je(b.value, (x) => (O(), Y("g", Xe({
        key: x.id,
        class: ["pfd-node", x.rotating ? "rotating" : x.terminal ? "terminal" : "unit", { dim: F(x.id) }],
        "data-severity": x.rotating ? e.severity(x.id) : void 0,
        title: Z(x),
        "aria-label": `${x.id} ${x.name}`
      }, { ref_for: !0 }, me(x)), [
        x.terminal ? (O(), Y("text", {
          key: 0,
          x: x.x,
          y: x.y + 4,
          "text-anchor": x.anchor,
          class: "pfd-terminal"
        }, he(x.name), 9, F2)) : (O(), Y(be, { key: 1 }, [
          T("rect", {
            class: "pfd-hit",
            x: x.x - x.w / 2 - 4,
            y: x.y - i(x).up - 4,
            width: x.w + 8,
            height: i(x).up + i(x).down + 8,
            rx: "6"
          }, null, 8, N2),
          Pe(fu, {
            kind: x.kind,
            w: x.w,
            h: x.h,
            floors: x.floors,
            mirrored: x.mirrored,
            transform: `translate(${x.x} ${x.y})`
          }, null, 8, ["kind", "w", "h", "floors", "mirrored", "transform"]),
          T("text", {
            x: x.at.x,
            y: x.at.y,
            "text-anchor": x.at.anchor,
            class: "pfd-label"
          }, he(x.text), 9, $2),
          x.rotating && e.alarmCount(x.id) ? (O(), Y("g", U2, [
            T("circle", {
              cx: s(x).x,
              cy: s(x).y,
              r: "8.5"
            }, null, 8, G2),
            T("text", {
              x: s(x).x,
              y: s(x).y + 3.5,
              "text-anchor": "middle"
            }, he(e.alarmCount(x.id)), 9, L2)
          ])) : Oe("", !0)
        ], 64))
      ], 16, B2))), 128))
    ], 12, w2));
  }
}, V2 = /* @__PURE__ */ So(H2, [["__scopeId", "data-v-2cf14df0"]]), q2 = { class: "donut-block" }, j2 = { class: "donut-wrap" }, z2 = ["aria-label"], W2 = {
  viewBox: "0 0 100 100",
  "aria-hidden": "true"
}, X2 = ["stroke", "stroke-dasharray", "stroke-dashoffset"], K2 = { class: "donut-hole" }, Y2 = { key: 0 }, Z2 = { class: "donut-legend" }, J2 = ["title"], Q2 = {
  key: 0,
  class: "donut-caption"
}, eP = {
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
    const t = e, n = D(() => t.segments.reduce((u, c) => u + (c.count || 0), 0)), r = 45, i = 5.5, o = 3.5, s = i / 2 / r * 180 / Math.PI, l = D(() => {
      if (!n.value) return [];
      let u = 0;
      return t.segments.flatMap((c) => {
        const d = (c.count || 0) / n.value * 360, f = u;
        if (u += d, !(c.count > 0) || c.key === "NONE") return [];
        if (d > 359.9) return [{ key: c.key, color: c.color, dash: null, offset: 0 }];
        const p = Math.max(0.01, d - 2 * s - o);
        return [{ key: c.key, color: c.color, dash: `${p} 360`, offset: -(f + (d - p) / 2) }];
      });
    }), a = D(() => `${t.label} ${t.segments.map((u) => `${u.label} ${u.count}`).join(", ")}`);
    return (u, c) => (O(), Y("div", q2, [
      T("div", j2, [
        T("div", {
          class: "donut",
          role: "img",
          "aria-label": a.value
        }, [
          (O(), Y("svg", W2, [
            T("g", {
              transform: "rotate(-90 50 50)",
              fill: "none",
              "stroke-width": i
            }, [
              T("circle", {
                class: "donut-track",
                cx: "50",
                cy: "50",
                r
              }),
              (O(!0), Y(be, null, Je(l.value, (d) => (O(), Y("circle", {
                key: d.key,
                cx: "50",
                cy: "50",
                r,
                pathLength: "360",
                "stroke-linecap": "round",
                stroke: d.color,
                "stroke-dasharray": d.dash,
                "stroke-dashoffset": d.offset
              }, null, 8, X2))), 128))
            ])
          ])),
          T("div", K2, [
            T("strong", null, [
              ft(he(e.centerValue), 1),
              e.unit ? (O(), Y("small", Y2, he(e.unit), 1)) : Oe("", !0)
            ]),
            T("span", null, he(e.centerLabel), 1)
          ])
        ], 8, z2),
        T("ul", Z2, [
          (O(!0), Y(be, null, Je(e.segments, (d) => (O(), Y("li", {
            key: d.key,
            class: je({ zero: !(d.count > 0) })
          }, [
            T("i", {
              style: kt({ background: d.color, color: d.color })
            }, null, 4),
            T("span", {
              title: d.label
            }, he(d.label), 9, J2),
            T("b", null, he(d.count), 1)
          ], 2))), 128))
        ])
      ]),
      e.caption ? (O(), Y("p", Q2, he(e.caption), 1)) : Oe("", !0)
    ]));
  }
}, ns = /* @__PURE__ */ So(eP, [["__scopeId", "data-v-b360af46"]]), tP = ["data-view", "data-chat-screen-summary"], nP = {
  key: 0,
  role: "alert"
}, rP = ["aria-label"], iP = { class: "alarm-surface" }, oP = { key: 0 }, sP = ["aria-label", "title"], lP = {
  key: 0,
  class: "board-error",
  role: "alert"
}, aP = {
  key: 1,
  class: "board-empty"
}, uP = {
  key: 2,
  class: "board-empty"
}, cP = {
  key: 3,
  class: "board-empty"
}, dP = { class: "alarm-rank" }, fP = ["aria-pressed", "title", "onPointerenter", "onFocus", "onClick"], pP = { class: "alarm-rank__no" }, mP = { class: "alarm-rank__main" }, hP = { class: "alarm-rank__equip" }, gP = {
  key: 0,
  class: "alarm-rank__id"
}, yP = ["title"], vP = ["data-priority", "aria-label"], bP = { class: "alarm-rank__meta" }, PP = { class: "alarm-rank__score" }, IP = { key: 0 }, _P = { key: 1 }, SP = ["datetime"], wP = { class: "rank-controls" }, xP = {
  key: 2,
  class: "trace-panel"
}, CP = { class: "board-empty" }, AP = {
  class: "short-nav",
  "aria-label": "대시보드 영역"
}, RP = ["aria-pressed", "onClick"], TP = { class: "plant-flow" }, kP = {
  class: "plant-picker",
  "aria-label": "플랜트 선택"
}, EP = ["aria-pressed", "title", "onClick"], DP = { class: "plant-code" }, MP = { class: "plant-name" }, OP = ["title"], BP = ["aria-label"], FP = { class: "sr-only" }, NP = { class: "pfd-head" }, $P = { class: "pfd-bars" }, UP = ["aria-label", "title"], GP = ["data-priority", "data-tip-label", "data-tip-value"], LP = ["aria-label", "title"], HP = ["data-handling", "data-tip-label", "data-tip-value"], VP = { class: "pfd-wrap" }, qP = {
  class: "summary-tabs",
  "aria-label": "현황 선택"
}, jP = ["aria-pressed", "onClick"], zP = { class: "summaries" }, WP = {
  key: 1,
  class: "board-error",
  role: "status"
}, XP = {
  key: 2,
  class: "board-empty"
}, KP = 3e3, YP = {
  __name: "DashboardView",
  setup(e) {
    const t = { HIGH: 0, MEDIUM: 1, LOW: 2 }, n = ($) => String($.priority ?? "").toUpperCase(), r = ($) => Object.hasOwn(t, n($)) ? t[n($)] : 3, i = wv(), o = Cv(), s = Qd(), l = Xh(), a = jc(), u = ar.map(($) => $.id), c = /* @__PURE__ */ ee(ob(u)), d = /* @__PURE__ */ ee(""), f = D(() => ar.find(($) => $.id === l.query.plant) || ar.find(($) => $.id === (c.value || d.value)) || ar[0]), p = window.refineryModel, h = ($) => Object.values(p[$].nodes).filter((re) => re.group).length, g = D(() => p[f.value.id]), v = D(() => s.status === "ready");
    let P = !1, b = null;
    function S() {
      clearTimeout(b), !P && (P = !0, d.value = lb(s.alarms, u), console.info("[dashboard] initial plant decided", { plant: d.value || u[0], received: u.filter(($) => s.hasPlant($)).length }));
    }
    Ae(() => [v.value, ar.every(($) => s.hasPlant($.id))], ([$, re]) => {
      P || c.value || !$ || (re ? S() : b ?? (b = setTimeout(S, KP)));
    }, { immediate: !0 }), Xn(() => clearTimeout(b));
    const _ = D(() => s.hasPlant(f.value.id)), F = D(() => s.status === "error" ? Xa(s.error) : null), N = D(() => F.value ? F.value.title : "실시간 알람을 불러오는 중…"), C = D(() => F.value ? wi.offline : Rv(s.connection)), A = D(() => {
      var $;
      return qv((($ = i.snapshot) == null ? void 0 : $.equipment) || [], s.alarms, v.value);
    }), z = D(() => A.value.filter(($) => $.eq.plant === f.value.id)), R = ($) => $.name ? $.name.replace(new RegExp("(?<=[가-힣][^()]*?)\\s*\\([^()가-힣]*\\)$"), "") : $.equipmentId, L = D(() => {
      const $ = new Map(A.value.map((re) => [fr(re.eq.plant, re.eq.equipmentId), re]));
      return s.alarms.map((re) => {
        const Te = $.get(fr(re.plant, re.equip_id));
        return {
          alarm: re,
          eq: (Te == null ? void 0 : Te.eq) ?? { plant: re.plant, equipmentId: re.equip_id },
          count: (Te == null ? void 0 : Te.open.length) ?? 1
        };
      });
    }), Z = D(() => zv(L.value.filter(($) => $.alarm.plant === f.value.id && tb($.alarm, i.equipment, l.query.signal)))), te = [["LOW", "Low"], ["MEDIUM", "Medium"], ["HIGH", "High"], ["NONE", "미분류"]], me = D(() => te.map(([$, re]) => ({
      key: $,
      label: re,
      count: Z.value.filter((Te) => (Object.hasOwn(t, n(Te.alarm)) ? n(Te.alarm) : "NONE") === $).length
    }))), M = ($, re, Te) => {
      const Ne = re.filter((X) => X.count);
      return Ne.length ? `${$} · ${Ne.map((X) => `${X.label} ${X.count}건`).join(", ")}` : Te;
    }, H = D(() => M(`${f.value.id} 열린 알람`, me.value, `${f.value.id} 열린 알람 없음`)), x = D(() => Mv(Z.value.map(($) => $.alarm))), q = D(() => [...o.alarms, ...Object.values(o.resolved)]), pe = ($) => s.activeCount($), J = ($) => s.alarms.filter((re) => fr(re.plant, re.equip_id) === fr(f.value.id, $)).length, Se = D(() => new Map(z.value.filter(($) => $.open.length).map(($) => [$.eq.equipmentId, $.open]))), de = D(() => jv(g.value, Se.value.keys())), ae = D(() => new Set([...de.value].map(($) => g.value.edges[$][1]).filter(($) => !Se.value.has($)))), xe = ($) => _.value ? Se.value.has($) ? "outlet" : ae.value.has($) ? "downstream" : "normal" : "unknown";
    function ge($, re) {
      const Te = g.value.edges.findIndex(([Ne, X]) => Ne === $ && X === re);
      return Te < 0 || !_.value ? "unknown" : Se.value.has($) ? "outlet" : de.value.has(Te) ? "downstream" : "normal";
    }
    const fe = s.dashboard, k = /* @__PURE__ */ ee(fe.plant === f.value.id && typeof fe.pathIndex == "string" ? fe.pathIndex : -1), j = /* @__PURE__ */ ee(1e3), U = /* @__PURE__ */ ee(null), ie = D(() => cb(f.value.id)), m = D(() => typeof k.value == "string" ? k.value : null), y = D(() => m.value ? Object.keys(g.value.nodes).filter(($) => g.value.nodes[$].unit_group_id === m.value) : null), w = D(() => m.value ? (ub[m.value] || []).filter(($) => g.value.nodes[$]) : []), E = D(() => [{ value: -1, label: "전체 흐름" }, ...ie.value.map(($) => ({ value: $.id, label: $.name }))]), B = ($) => ({ path: "/3d-view", query: { plant: f.value.id, ...$ ? { asset: $ } : {} } }), G = ($) => ({ path: "/equip", query: { equip_id: $.equipmentKey || $.equipmentId } }), W = ($) => Js(ib[$] || g.value.nodes[$].name.split(" (")[0]);
    function Q($) {
      return c.value = $, sb($), a.replace({ query: { ...l.query, plant: $ } });
    }
    Ae(f, () => {
      k.value = -1;
    }, { flush: "sync" });
    let K;
    Ae([f, k], () => {
      Object.assign(s.dashboard, { plant: f.value.id, pathIndex: k.value });
    }, { immediate: !0 });
    const V = D({ get: () => s.dashboard.selectedKey, set: ($) => {
      s.dashboard.selectedKey = $;
    } }), se = D(() => Z.value.find(($) => In($.alarm) === V.value) || Z.value[0] || null), ne = /* @__PURE__ */ ee(""), ce = /* @__PURE__ */ ee(""), ye = D(() => Z.value.find(($) => In($.alarm) === (ne.value || ce.value)) || se.value);
    function Re($) {
      var Te;
      if (!$ || $.eq.plant !== f.value.id) return;
      const re = (Te = g.value.nodes[$.eq.equipmentId]) == null ? void 0 : Te.unit_group_id;
      re && (k.value = re);
    }
    async function Fe($) {
      $ && (V.value = In($.alarm), i.selectAlarmContext($.alarm), f.value.id !== $.eq.plant && await Q($.eq.plant), Re($), ii.value = "공정");
    }
    const Ee = [["HIGH", "High", "#e5534b"], ["MEDIUM", "Medium", "#e8a33d"], ["LOW", "Low", "#3ecf8e"], ["OTHER", "미분류", "#8e8e93"]], Ve = D(() => {
      var re;
      if (!v.value) return [{ key: "NONE", label: "알람 미연결", count: A.value.length, color: "light-dark(rgb(0 0 0 / .14), rgb(255 255 255 / .2))" }];
      const $ = { HIGH: 0, MEDIUM: 0, LOW: 0, OTHER: 0, NONE: 0 };
      for (const Te of A.value) {
        if (!Te.open.length) {
          $.NONE++;
          continue;
        }
        $[((re = Ee[Math.min(...Te.open.map(r))]) == null ? void 0 : re[0]) || "OTHER"]++;
      }
      return [
        ...Ee.filter(([Te]) => Te !== "OTHER" || $.OTHER).map(([Te, Ne, X]) => ({ key: Te, label: Ne, count: $[Te], color: X })),
        { key: "NONE", label: "알람 없음", count: $.NONE, color: "light-dark(rgb(0 0 0 / .14), rgb(255 255 255 / .2))" }
      ];
    }), We = D(() => o.status === "error" ? Xa(o.error) : null), It = D(() => {
      const $ = q.value.filter((re) => re.status === "CLEARED").length;
      return [{ key: "OPEN", label: "진행 중", count: q.value.length - $, color: "#2f6fed" }, { key: "CLEARED", label: "해소", count: $, color: "#3ecf8e" }];
    }), ot = /* @__PURE__ */ ee(null);
    let nn = !1, Cr = "";
    async function st() {
      let $;
      try {
        const re = await rb();
        ot.value = re, nn = !re, $ = re ? "completed" : "not_deployed";
      } catch (re) {
        $ = `failed status=${re.status ?? "-"} error_type=${re.name}`;
      }
      $ !== Cr && (Cr = $, console[$.startsWith("failed") ? "warn" : "info"](`[team-handlings] load ${$}`));
    }
    const _t = [["IN_PROGRESS", "PROGRESS", "#2f6fed"], ["COMPLETED", "DONE", "#3ecf8e"], ["IGNORED", "IGNORED", "#e8a33d"]], rr = D(() => {
      if (!ot.value) return null;
      const $ = Date.now() - es * 864e5, re = new Set(A.value.map((Ne) => Ne.eq.equipmentKey)), Te = ot.value.filter((Ne) => re.has(Ne.equipment_id) && Date.parse(Ne.updated_at) >= $);
      return _t.map(([Ne, X, vt]) => ({
        key: X,
        label: X === "DONE" ? "알람 대응 완료" : nu(X),
        color: vt,
        count: Te.filter((Ar) => Ar.handling_status === Ne).length
      }));
    }), ir = D(() => {
      if (!ot.value) {
        const Ne = q.value.filter((vt) => vt.plant.toUpperCase() === f.value.id), X = Ne.filter((vt) => vt.status === "CLEARED").length;
        return [{ key: "PROGRESS", label: "진행 중", count: Ne.length - X }, { key: "DONE", label: "해소", count: X }];
      }
      const $ = Date.now() - es * 864e5, re = new Set(z.value.map((Ne) => Ne.eq.equipmentKey)), Te = ot.value.filter((Ne) => re.has(Ne.equipment_id) && Date.parse(Ne.updated_at) >= $);
      return _t.map(([Ne, X]) => ({
        key: X,
        label: X === "DONE" ? "알람 대응 완료" : nu(X),
        count: Te.filter((vt) => vt.handling_status === Ne).length
      }));
    }), gl = D(() => M(`${f.value.id} 알람 대응 현황`, ir.value, `${f.value.id} 알람 대응 기록 없음`)), df = D(() => {
      var $;
      return (($ = rr.value) == null ? void 0 : $.reduce((re, Te) => re + Te.count, 0)) ?? 0;
    }), ff = D(() => q.value.length ? Math.round(It.value[1].count / q.value.length * 100) : "—");
    Ae(U, ($) => {
      K == null || K.disconnect(), $ && (K = new ResizeObserver(([re]) => {
        re.contentRect.width && (j.value = re.contentRect.width);
      }), K.observe($));
    }, { flush: "post" });
    let wo;
    function yl() {
      s.start(), o.start({ includeHistory: !0, allPages: !0 }), nn = !1, st(), clearInterval(wo), wo = setInterval(() => {
        document.hidden || (i.refresh(), o.refresh(), nn || st());
      }, 3e4);
    }
    function vl() {
      clearInterval(wo), s.stop(), o.stop();
    }
    function pf() {
      s.stop(), s.start();
    }
    function mf() {
      o.stop(), o.start({ includeHistory: !0, allPages: !0 });
    }
    Rt(yl), rc(yl), ic(vl), Xn(() => {
      K == null || K.disconnect(), vl();
    });
    const ii = /* @__PURE__ */ ee("공정"), oi = /* @__PURE__ */ ee(1), xo = ["총 설비 상태", "총 알람 현황"];
    return ($, re) => {
      var Ne;
      const Te = _p("RouterLink");
      return O(), Y("main", {
        class: "control-board",
        "data-view": ii.value,
        "data-chat-screen-summary": F.value || !v.value ? `대시보드 · ${N.value}` : _.value ? I(nb)(`대시보드 · ${f.value.id} 우선순위 목록`, Z.value.map((X) => X.alarm)) : `대시보드 · ${f.value.id} 활성 알람 수신 대기 중입니다.`
      }, [
        I(i).refreshError ? (O(), Y("small", nP, he(I(i).refreshError), 1)) : Oe("", !0),
        T("section", {
          class: "alarm-focus",
          "aria-label": f.value.id + " 우선순위 알람"
        }, [
          T("div", iP, [
            T("header", null, [
              T("h2", null, he(f.value.id) + " 우선순위 알람", 1),
              v.value ? (O(), Y("small", oP, he(Z.value.length) + "건", 1)) : Oe("", !0),
              T("span", {
                class: je(["conn", C.value.tone]),
                role: "status",
                "aria-label": C.value.label,
                title: C.value.label
              }, he(C.value.tone === "live" ? "" : C.value.label), 11, sP)
            ]),
            F.value ? (O(), Y("div", lP, [
              T("b", null, he(F.value.title), 1),
              T("p", null, he(F.value.message), 1),
              F.value.canRetry ? (O(), Y("button", {
                key: 0,
                type: "button",
                onClick: pf
              }, "다시 시도")) : Oe("", !0)
            ])) : v.value ? _.value ? Z.value.length ? (O(), Y(be, { key: 4 }, [
              T("ol", dP, [
                (O(!0), Y(be, null, Je(Z.value, (X, vt) => {
                  var Ar;
                  return O(), Y("li", {
                    key: I(In)(X.alarm)
                  }, [
                    T("button", {
                      "aria-pressed": se.value && I(In)(se.value.alarm) === I(In)(X.alarm),
                      title: X.eq.name ? `${X.eq.name} (${X.eq.equipmentId})` : X.eq.equipmentId,
                      onPointerenter: (Rr) => Rr.pointerType !== "touch" && (ne.value = I(In)(X.alarm)),
                      onPointerleave: re[0] || (re[0] = (Rr) => ne.value = ""),
                      onFocus: (Rr) => ce.value = I(In)(X.alarm),
                      onBlur: re[1] || (re[1] = (Rr) => ce.value = ""),
                      onClick: (Rr) => Fe(X)
                    }, [
                      T("b", pP, he(vt + 1), 1),
                      T("span", mP, [
                        T("strong", hP, [
                          ft(he(R(X.eq)), 1),
                          X.eq.name ? (O(), Y("span", gP, "(" + he(X.eq.equipmentId) + ")", 1)) : Oe("", !0)
                        ]),
                        T("span", {
                          class: "alarm-rank__cause",
                          title: I(Qa)(X.alarm)
                        }, "– " + he(I(Qa)(X.alarm)), 9, yP)
                      ]),
                      T("em", {
                        class: "alarm-rank__grade",
                        "data-priority": X.alarm.priority || "NONE",
                        "aria-label": `대응 우선순위 ${I(Ja)(X.alarm)}`
                      }, he(I(Ja)(X.alarm)), 9, vP),
                      T("span", bP, [
                        T("span", PP, [
                          re[3] || (re[3] = T("span", { class: "sr-only" }, "AE 우선순위 점수 ", -1)),
                          x.value && I(qi)(X.alarm) && ((Ar = I(Jn)(X.alarm)) == null ? void 0 : Ar.isNew) === !1 ? (O(), Y("i", IP, "기존 ")) : Oe("", !0),
                          ft(he(I(Wv)(X.alarm, I(Jn)(X.alarm))), 1),
                          re[4] || (re[4] = T("i", null, "점", -1)),
                          X.count > 1 ? (O(), Y("small", _P, he(I(Xv)(X.count)), 1)) : Oe("", !0)
                        ]),
                        T("time", {
                          datetime: X.alarm.occurred_at
                        }, he(I(xi)(X.alarm.occurred_at)), 9, SP)
                      ])
                    ], 40, fP)
                  ]);
                }), 128))
              ]),
              T("div", wP, [
                se.value ? (O(), _e(Te, {
                  key: 0,
                  class: "rank-detail rank-equip",
                  to: G(se.value.eq)
                }, {
                  default: ue(() => [...re[5] || (re[5] = [
                    ft("설비 현황", -1),
                    T("span", { "aria-hidden": "true" }, "↗", -1)
                  ])]),
                  _: 1
                }, 8, ["to"])) : Oe("", !0),
                se.value ? (O(), _e(Te, {
                  key: 1,
                  class: "rank-detail",
                  to: { name: "live-alarm-detail", params: { plant: se.value.alarm.plant, alarmId: se.value.alarm.alarm_id } }
                }, {
                  default: ue(() => [
                    ft(he(se.value.eq.equipmentId) + " 상세·대응", 1),
                    re[6] || (re[6] = T("span", { "aria-hidden": "true" }, "↗", -1))
                  ]),
                  _: 1
                }, 8, ["to"])) : Oe("", !0)
              ])
            ], 64)) : (O(), Y("p", cP, he(f.value.id) + "에 열린 알람이 없습니다.", 1)) : (O(), Y("p", uP, he(f.value.id) + " 활성 알람 수신 대기", 1)) : (O(), Y("p", aP, he(N.value), 1))
          ])
        ], 8, rP),
        ye.value ? (O(), _e(Ub, {
          key: 1,
          alarm: ye.value.alarm,
          equipment: ye.value.eq,
          dataset: (Ne = I(i).snapshot) == null ? void 0 : Ne.datasetId
        }, null, 8, ["alarm", "equipment", "dataset"])) : (O(), Y("section", xP, [
          T("p", CP, he(v.value ? "선택할 알람이 없습니다." : N.value), 1)
        ])),
        T("nav", AP, [
          (O(), Y(be, null, Je(["공정", "현황"], (X) => T("button", {
            key: X,
            "aria-pressed": ii.value === X,
            onClick: (vt) => ii.value = X
          }, he(X), 9, RP)), 64))
        ]),
        T("div", TP, [
          T("section", kP, [
            (O(!0), Y(be, null, Je(I(ar), (X) => (O(), Y("button", {
              key: X.id,
              "aria-pressed": X.id === f.value.id,
              title: X.name,
              onClick: (vt) => Q(X.id)
            }, [
              T("span", DP, he(X.id), 1),
              T("span", MP, he(X.name), 1),
              T("small", {
                class: "model-count",
                title: "3D 설비 " + h(X.id) + "대"
              }, he(h(X.id)) + "대", 9, OP),
              T("span", {
                class: je(["plant-alarm-count", { active: I(s).hasPlant(X.id) && pe(X.id) > 0 }]),
                "aria-label": I(s).hasPlant(X.id) ? `활성 알람 ${pe(X.id)}건` : "알람 집계 미연결"
              }, he(I(s).hasPlant(X.id) ? pe(X.id) : "—"), 11, BP)
            ], 8, EP))), 128))
          ]),
          T("section", {
            ref_key: "diagram",
            ref: U,
            class: "flow-sheet pfd-sheet"
          }, [
            T("h2", FP, he(f.value.id) + " 공정 흐름도", 1),
            T("header", NP, [
              T("div", $P, [
                re[7] || (re[7] = T("span", {
                  class: "pfd-bar-name",
                  "aria-hidden": "true"
                }, "알람", -1)),
                T("div", {
                  class: "pfd-alarms",
                  role: "img",
                  "aria-label": H.value,
                  title: me.value.some((X) => X.count) ? `${f.value.id} 열린 알람` : H.value,
                  "data-tip-rows": ""
                }, [
                  (O(!0), Y(be, null, Je(me.value, (X) => (O(), Y("i", {
                    key: X.key,
                    class: je({ zero: !X.count }),
                    "data-priority": X.key,
                    "data-tip-label": X.count ? X.label : null,
                    "data-tip-value": `${X.count}건`,
                    style: kt({ flexGrow: X.count })
                  }, null, 14, GP))), 128))
                ], 8, UP),
                re[8] || (re[8] = T("span", {
                  class: "pfd-bar-name",
                  "aria-hidden": "true"
                }, "대응", -1)),
                T("div", {
                  class: "pfd-alarms",
                  role: "img",
                  "aria-label": gl.value,
                  title: ir.value.some((X) => X.count) ? `${f.value.id} 알람 대응 현황` : gl.value,
                  "data-tip-rows": ""
                }, [
                  (O(!0), Y(be, null, Je(ir.value, (X) => (O(), Y("i", {
                    key: X.key,
                    class: je({ zero: !X.count }),
                    "data-handling": X.key,
                    "data-tip-label": X.count ? X.label : null,
                    "data-tip-value": `${X.count}건`,
                    style: kt({ flexGrow: X.count })
                  }, null, 14, HP))), 128))
                ], 8, LP)
              ]),
              Pe(I(Kd), {
                modelValue: k.value,
                "onUpdate:modelValue": re[2] || (re[2] = (X) => k.value = X),
                class: "pfd-route",
                "aria-label": "Unit Group",
                options: E.value
              }, null, 8, ["modelValue", "options"])
            ]),
            T("div", VP, [
              Pe(V2, {
                plant: f.value.id,
                topology: g.value,
                group: y.value,
                "group-extra": w.value,
                ready: _.value,
                "node-state": xe,
                "flow-state": ge,
                severity: (X) => I(Yv)(Se.value.get(X)),
                "alarm-count": (X) => _.value ? J(X) : 0,
                label: W,
                link: B
              }, null, 8, ["plant", "topology", "group", "group-extra", "ready", "severity", "alarm-count"])
            ]),
            re[9] || (re[9] = T("div", {
              class: "flow-legend",
              role: "group",
              "aria-label": "배관 범례"
            }, [
              T("span", null, [
                T("i", { "data-flow": "normal" }),
                ft("정상")
              ]),
              T("span", null, [
                T("i", { "data-flow": "outlet" }),
                ft("알람 발생")
              ]),
              T("span", null, [
                T("i", { "data-flow": "downstream" }),
                ft("알람 영향")
              ]),
              T("span", null, [
                T("i", { "data-flow": "unknown" }),
                ft("미확인")
              ])
            ], -1))
          ], 512)
        ]),
        T("nav", qP, [
          (O(), Y(be, null, Je(xo, (X, vt) => T("button", {
            key: X,
            "aria-pressed": oi.value === vt,
            onClick: (Ar) => oi.value = vt
          }, he(X), 9, jP)), 64))
        ]),
        T("div", zP, [
          T("section", {
            class: je(["metric", { chosen: oi.value === 0 }])
          }, [
            T("h2", null, he(xo[0]), 1),
            Pe(ns, {
              label: "총 설비 상태",
              segments: Ve.value,
              "center-value": A.value.length,
              unit: "대",
              "center-label": "전체 설비"
            }, null, 8, ["segments", "center-value"])
          ], 2),
          T("section", {
            class: je(["metric", { chosen: oi.value === 1 }])
          }, [
            T("h2", null, he(xo[1]), 1),
            rr.value ? (O(), _e(ns, {
              key: 0,
              label: "총 알람 현황",
              segments: rr.value,
              "center-value": df.value,
              unit: "건",
              "center-label": `최근 ${I(es)}일`
            }, null, 8, ["segments", "center-value", "center-label"])) : We.value ? (O(), Y("div", WP, [
              re[10] || (re[10] = T("b", null, "알람 이력을 불러오지 못했습니다.", -1)),
              We.value.canRetry ? (O(), Y("button", {
                key: 0,
                type: "button",
                onClick: mf
              }, "다시 불러오기")) : Oe("", !0)
            ])) : I(o).status !== "ready" ? (O(), Y("p", XP, "알람 이력 조회 대기")) : (O(), _e(ns, {
              key: 3,
              label: "총 알람 현황",
              segments: It.value,
              "center-value": ff.value,
              unit: q.value.length ? "%" : "",
              "center-label": "해소율",
              caption: q.value.length ? "" : "이 기간에 발생한 알람이 없습니다."
            }, null, 8, ["segments", "center-value", "unit", "caption"]))
          ], 2)
        ])
      ], 8, tP);
    };
  }
}, cf = { render: () => wt("div", { class: "workspace-shell ops-shell" }, wt("div", { class: "workspace-body" }, wt("div", { class: "workspace-main" }, wt(YP)))) }, pu = { render: () => null }, hl = Wh({
  history: Ch(),
  routes: [
    { path: "/dashboard", component: cf },
    { path: "/alarms/live/:plant/:alarmId", name: "live-alarm-detail", component: pu },
    { path: "/:rest(.*)*", component: pu }
  ]
});
hl.beforeEach((e) => e.path === "/dashboard");
hl.replace("/dashboard");
Qh();
Gm({ render: () => wt(cf) }).use(qm()).use(hl).mount("#app");
