import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/o57vzrv-i.css';
import '../../css/j/j76rl3p8y.css';
import '../../css/f/f7nzby0xn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="o57vzrv-i"/><path class="j76rl3p8y"/><path class="f7nzby0xn"/></g>`,
		"fallback": "withicons-bauhaus:dolphin",
	});
}

export default Component;
