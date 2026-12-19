import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vllpqutzj.css';
import '../../css/k/ksrxbw6sx.css';
import '../../css/f/fwbq6acub.css';
import '../../css/u/urhgemu8u.css';
import '../../css/r/rovxitunw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vllpqutzj"/><path class="ksrxbw6sx"/><path class="fwbq6acub"/><path class="urhgemu8u"/><path class="rovxitunw"/></g>`,
		"fallback": "fmicon:eraser-outline",
	});
}

export default Component;
