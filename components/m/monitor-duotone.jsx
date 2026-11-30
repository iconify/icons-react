import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j8_7_znbm.css';
import '../../css/v/vdk2r_b6r.css';
import '../../css/v/vla8yvbup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j8_7_znbm"/><path class="j8_7_znbm"/><path class="vdk2r_b6r"/><path class="vla8yvbup"/></g>`,
		"fallback": "kineticons:monitor-duotone",
	});
}

export default Component;
