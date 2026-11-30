import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t6pbegb1n.css';
import '../../css/i/i1uew6b0p.css';
import '../../css/h/heyksv45q.css';
import '../../css/r/rdzqzfl2t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t6pbegb1n"/><path class="i1uew6b0p"/><path class="heyksv45q"/><path class="rdzqzfl2t"/><path class="i1uew6b0p"/></g>`,
		"fallback": "kineticons:mouse-left-duotone",
	});
}

export default Component;
