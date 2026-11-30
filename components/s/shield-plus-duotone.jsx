import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ezzhmbj5r.css';
import '../../css/x/x1_r36phd.css';
import '../../css/l/l517yxbln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ezzhmbj5r"/><path class="ezzhmbj5r"/><path class="x1_r36phd"/><path class="l517yxbln"/></g>`,
		"fallback": "kineticons:shield-plus-duotone",
	});
}

export default Component;
