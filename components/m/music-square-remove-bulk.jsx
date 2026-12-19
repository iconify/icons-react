import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tye0eobsx.css';
import '../../css/b/bid96bfzr.css';
import '../../css/a/acouy0-xs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tye0eobsx"/><path class="bid96bfzr"/><path class="acouy0-xs"/></g>`,
		"fallback": "fmicon:music-square-remove-bulk",
	});
}

export default Component;
