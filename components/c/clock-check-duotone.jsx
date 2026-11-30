import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dcv0llb9o.css';
import '../../css/h/hwcs2oboj.css';
import '../../css/i/iddrhtujz.css';
import '../../css/q/ql9w4rbqj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dcv0llb9o"/><path class="hwcs2oboj"/><path class="iddrhtujz"/><path class="ql9w4rbqj"/></g>`,
		"fallback": "kineticons:clock-check-duotone",
	});
}

export default Component;
