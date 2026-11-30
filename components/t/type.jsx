import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r7xk8o29f.css';
import '../../css/v/ve539obsq.css';
import '../../css/m/m91it7bsg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r7xk8o29f"/><path class="ve539obsq"/><path class="m91it7bsg"/></g>`,
		"fallback": "kineticons:type",
	});
}

export default Component;
