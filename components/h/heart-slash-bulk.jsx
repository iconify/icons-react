import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k2fgpmbtz.css';
import '../../css/r/r2yagf3xq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k2fgpmbtz"/><path class="r2yagf3xq"/></g>`,
		"fallback": "fmicon:heart-slash-bulk",
	});
}

export default Component;
