import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/j/j1k3iz_6w.css';
import '../../css/c/cn-3c0hbw.css';
import '../../css/w/w3f_qh89f.css';
import '../../css/s/si8pqvb3z.css';
import '../../css/v/vh-54hvsl.css';
import '../../css/x/xijo6cb-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="j1k3iz_6w wm-shadow"/><path class="cn-3c0hbw wm-shadow"/><path class="w3f_qh89f"/><path class="si8pqvb3z"/><path class="vh-54hvsl"/><path class="wm-s xijo6cb-d"/></g>`,
		"fallback": "withicons-brutal:cloud-sun-rain",
	});
}

export default Component;
