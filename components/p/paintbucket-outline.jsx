import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y0e4crbnv.css';
import '../../css/m/me059tb3a.css';
import '../../css/v/v947980qk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y0e4crbnv"/><path class="me059tb3a"/><path class="v947980qk"/></g>`,
		"fallback": "fmicon:paintbucket-outline",
	});
}

export default Component;
