import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t0d8o7b_i.css';
import '../../css/n/nr9l88v8m.css';
import '../../css/h/h-97k7m5a.css';
import '../../css/i/iagr-0b7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t0d8o7b_i"/><path class="nr9l88v8m"/><path class="h-97k7m5a"/><path class="iagr-0b7k"/></g>`,
		"fallback": "biskit:headset",
	});
}

export default Component;
