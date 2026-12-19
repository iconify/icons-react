import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z28t3b-3d.css';
import '../../css/r/rq7tj6bfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z28t3b-3d"/><path class="rq7tj6bfo"/></g>`,
		"fallback": "fmicon:vuesax-bulk",
	});
}

export default Component;
