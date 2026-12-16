import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/pqe--eb1i.css';
import '../../css/t/t7ij6cx3i.css';
import '../../css/g/g9ce37b4t.css';
import '../../css/f/fcv1zwxpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="pqe--eb1i wm-shadow"/><path class="t7ij6cx3i wm-shadow"/><path class="g9ce37b4t"/><path class="fcv1zwxpy"/></g>`,
		"fallback": "withicons-brutal:tv-minimal",
	});
}

export default Component;
