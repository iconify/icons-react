import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x8xyidb1n.css';
import '../../css/c/cjek1ib-r.css';
import '../../css/v/vrecxx6kh.css';
import '../../css/j/jtt8g10_o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x8xyidb1n"/><path class="x8xyidb1n"/><path class="cjek1ib-r"/><path class="vrecxx6kh"/><path class="jtt8g10_o"/></g>`,
		"fallback": "kineticons:pc-case-duotone",
	});
}

export default Component;
