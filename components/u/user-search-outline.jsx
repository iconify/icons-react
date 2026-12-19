import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nc72ohbfs.css';
import '../../css/c/c9m26qbgg.css';
import '../../css/k/kdlqg094d.css';
import '../../css/c/cxcioov4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nc72ohbfs"/><path class="c9m26qbgg"/><path class="kdlqg094d"/><path class="cxcioov4l"/></g>`,
		"fallback": "fmicon:user-search-outline",
	});
}

export default Component;
