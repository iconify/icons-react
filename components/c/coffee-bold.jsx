import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hrgiiqbvh.css';
import '../../css/b/bzjv0856e.css';
import '../../css/p/p5dwrfzcx.css';
import '../../css/c/cb267w13v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hrgiiqbvh"/><path class="bzjv0856e"/><path class="p5dwrfzcx"/><path class="cb267w13v"/></g>`,
		"fallback": "fmicon:coffee-bold",
	});
}

export default Component;
