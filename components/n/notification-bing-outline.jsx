import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g7dzh7b6e.css';
import '../../css/u/ulv62_cdx.css';
import '../../css/i/i_t4m406p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g7dzh7b6e"/><path class="ulv62_cdx"/><path class="i_t4m406p"/></g>`,
		"fallback": "fmicon:notification-bing-outline",
	});
}

export default Component;
