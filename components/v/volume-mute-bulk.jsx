import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k2aodsz0z.css';
import '../../css/r/rhfmf6b3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k2aodsz0z"/><path class="rhfmf6b3l"/></g>`,
		"fallback": "fmicon:volume-mute-bulk",
	});
}

export default Component;
