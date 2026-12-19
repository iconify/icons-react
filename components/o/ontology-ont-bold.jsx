import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bku2sjbdq.css';
import '../../css/n/n8a-tzbkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bku2sjbdq"/><path class="n8a-tzbkw"/></g>`,
		"fallback": "fmicon:ontology-ont-bold",
	});
}

export default Component;
