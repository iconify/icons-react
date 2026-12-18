import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v_p5t7bgj.css';
import '../../css/g/gnuwisbti.css';
import '../../css/e/es66z4b7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v_p5t7bgj"/><path class="gnuwisbti"/><path class="es66z4b7i"/></g>`,
		"fallback": "biskit:music-note",
	});
}

export default Component;
