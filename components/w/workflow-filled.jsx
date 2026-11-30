import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/brfn0yoqc.css';
import '../../css/c/cr3-j_vgf.css';
import '../../css/c/cpu0s2uea.css';
import '../../css/z/zxgvtyada.css';
import '../../css/c/ce22cyb5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="brfn0yoqc"/><path class="cr3-j_vgf"/><path class="cpu0s2uea"/><path class="zxgvtyada"/><path class="ce22cyb5j"/></g>`,
		"fallback": "kineticons:workflow-filled",
	});
}

export default Component;
