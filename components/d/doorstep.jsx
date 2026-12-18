import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c_ovkjbsn.css';
import '../../css/n/n2w70-buk.css';
import '../../css/m/m6isicimu.css';
import '../../css/i/i0zt78ivk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c_ovkjbsn"/><path class="n2w70-buk"/><path class="m6isicimu"/><circle class="i0zt78ivk"/></g>`,
		"fallback": "nodo:doorstep",
	});
}

export default Component;
