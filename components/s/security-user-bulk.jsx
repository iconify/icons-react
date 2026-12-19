import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yn20uws8d.css';
import '../../css/a/a3tfd01hq.css';
import '../../css/z/z4xsppcjo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yn20uws8d"/><path class="a3tfd01hq"/><path class="z4xsppcjo"/></g>`,
		"fallback": "fmicon:security-user-bulk",
	});
}

export default Component;
