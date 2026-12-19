import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/itrp27tbe.css';
import '../../css/k/k_lw21x2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="itrp27tbe"/><path class="k_lw21x2f"/></g>`,
		"fallback": "fmicon:play-bulk",
	});
}

export default Component;
