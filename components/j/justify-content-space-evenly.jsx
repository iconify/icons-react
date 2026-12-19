import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/db0wm_p_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="db0wm_p_q"/>`,
		"fallback": "qingicon:justify-content-space-evenly",
	});
}

export default Component;
