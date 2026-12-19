import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x_ax1ybgf.css';
import '../../css/u/u3cfndb1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x_ax1ybgf"/><path class="u3cfndb1w"/></g>`,
		"fallback": "fmicon:aquarius-bold",
	});
}

export default Component;
