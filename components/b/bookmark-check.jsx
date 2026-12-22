import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/tgcmawf_j.css';
import '../../css/r/ryn5er2rk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="tgcmawf_j"/><path class="ryn5er2rk"/></g>`,
		"fallback": "matita:bookmark-check",
	});
}

export default Component;
