import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gsr6d2bxb.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uw25q2bnw.css';
import '../../css/t/ts3j59bli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gsr6d2bxb secondary"/><g class="dt0cm9dhy primary"><path class="uw25q2bnw"/><path class="ts3j59bli"/></g>`,
		"fallback": "iconaut:terraform-duo",
	});
}

export default Component;
