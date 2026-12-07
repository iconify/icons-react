import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bvh_im2dd.css';
import '../../css/o/o3ydgwd5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bvh_im2dd"/><path class="o3ydgwd5p"/></g>`,
		"fallback": "reicon:amazon",
	});
}

export default Component;
