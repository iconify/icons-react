import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xkem7lb9p.css';
import '../../css/i/ikqlb4qru.css';
import '../../css/b/b2vc_gbuo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xkem7lb9p"/><path class="ikqlb4qru"/><path class="b2vc_gbuo"/></g>`,
		"fallback": "fmicon:filter-search-outline",
	});
}

export default Component;
