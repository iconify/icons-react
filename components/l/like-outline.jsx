import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s2acx7idg.css';
import '../../css/u/uxu-vvb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s2acx7idg"/><path class="uxu-vvb5c"/></g>`,
		"fallback": "fmicon:like-outline",
	});
}

export default Component;
