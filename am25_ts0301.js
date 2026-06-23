const exposes = require('zigbee-herdsman-converters/lib/exposes');
const tuya = require('zigbee-herdsman-converters/lib/tuya');
const e = exposes.presets;
const ea = exposes.access;

const definition = {
    fingerprint: [
        { modelID: 'TS0301', manufacturerName: '_TZE218_q1rox5d1' },
    ],
    model: 'AM25-1/25-MEL-P-Z',
    vendor: 'A-OK',
    description: 'Roller blind motor with limit setting',
    fromZigbee: [tuya.fz.datapoints],
    toZigbee: [tuya.tz.datapoints],
    configure: tuya.configureMagicPacket,
    exposes: [
        e.cover_position().setAccess('position', ea.STATE_SET),
        e.battery(),
        e.enum('border', ea.SET, ['up', 'down', 'remove_top_bottom'])
            .withDescription('Лимиты: up=верхний, down=нижний, remove_top_bottom=сброс'),
        e.enum('reverse_direction', ea.STATE_SET, ['normal', 'reversed'])
            .withDescription('Направление мотора'),
        e.numeric('position_best', ea.STATE_SET)
            .withValueMin(0).withValueMax(100)
            .withDescription('Избранная позиция'),
    ],
    meta: {
        tuyaDatapoints: [
            [1, 'state', tuya.valueConverterBasic.lookup({
                'OPEN': tuya.enum(0),
                'STOP': tuya.enum(1),
                'CLOSE': tuya.enum(2),
            })],
            [2, 'position', tuya.valueConverter.coverPosition],
            [3, 'position', tuya.valueConverter.coverPosition],
            [5, 'reverse_direction', tuya.valueConverterBasic.lookup({
                'normal': false,
                'reversed': true,
            })],
            [12, 'fault', tuya.valueConverter.raw],
            [16, 'border', tuya.valueConverterBasic.lookup({
                'up':                tuya.enum(0),
                'down':              tuya.enum(1),
                'remove_top_bottom': tuya.enum(2),
            })],
            [19, 'position_best', tuya.valueConverter.raw],
            [103, null, tuya.valueConverter.raw],
        ],
    },
};

module.exports = definition;
