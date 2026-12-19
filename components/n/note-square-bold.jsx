import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uk7d54b5x.css';
import '../../css/u/u8f3ykb1y.css';
import '../../css/p/pq_1_zhye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uk7d54b5x"/><path class="u8f3ykb1y"/><path class="pq_1_zhye"/></g>`,
		"fallback": "fmicon:note-square-bold",
	});
}

export default Component;
