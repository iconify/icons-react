import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/teuhwzbbz.css';
import '../../css/w/wj94q6ble.css';
import '../../css/y/y_tq40zug.css';
import '../../css/j/jyqcg84cw.css';
import '../../css/a/a3m7hwbga.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="teuhwzbbz"/><path class="wj94q6ble"/><path class="y_tq40zug"/><path class="jyqcg84cw"/><path class="a3m7hwbga"/></g>`,
		"fallback": "biskit:body-shape",
	});
}

export default Component;
