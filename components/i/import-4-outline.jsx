import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i4jec-bzk.css';
import '../../css/e/egf5fbbpy.css';
import '../../css/w/w3u4y1x7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i4jec-bzk"/><path class="egf5fbbpy"/><path class="w3u4y1x7r"/></g>`,
		"fallback": "fmicon:import-4-outline",
	});
}

export default Component;
