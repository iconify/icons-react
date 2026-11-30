import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ey18teb8o.css';
import '../../css/j/jbf_2_baf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ey18teb8o"/><path class="jbf_2_baf"/></g>`,
		"fallback": "kineticons:letter-j-duotone",
	});
}

export default Component;
