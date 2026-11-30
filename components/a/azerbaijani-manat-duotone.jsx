import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jzf381bfh.css';
import '../../css/n/n5vstr2pv.css';
import '../../css/r/r7xk8o29f.css';
import '../../css/h/h6xh0nv0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jzf381bfh"/><path class="n5vstr2pv"/><path class="r7xk8o29f"/><path class="h6xh0nv0q"/></g>`,
		"fallback": "kineticons:azerbaijani-manat-duotone",
	});
}

export default Component;
