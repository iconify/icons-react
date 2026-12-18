import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mfp9yuvss.css';
import '../../css/w/w-lk6hxlm.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mfp9yuvss"/><path class="w-lk6hxlm"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:undo-square",
	});
}

export default Component;
