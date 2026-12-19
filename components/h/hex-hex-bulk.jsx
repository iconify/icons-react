import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p5l4bky5d.css';
import '../../css/t/txvzdv1jj.css';
import '../../css/d/dhiqesbiy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p5l4bky5d"/><path class="txvzdv1jj"/><path class="dhiqesbiy"/></g>`,
		"fallback": "fmicon:hex-hex-bulk",
	});
}

export default Component;
