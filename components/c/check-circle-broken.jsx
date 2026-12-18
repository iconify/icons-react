import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tau6fcbzn.css';
import '../../css/q/qu35-sbpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tau6fcbzn"/><path class="qu35-sbpf"/></g>`,
		"fallback": "biskit:check-circle-broken",
	});
}

export default Component;
