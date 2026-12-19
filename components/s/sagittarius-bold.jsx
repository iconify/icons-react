import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rexchp62p.css';
import '../../css/v/v75ebdc-k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rexchp62p"/><path class="v75ebdc-k"/></g>`,
		"fallback": "fmicon:sagittarius-bold",
	});
}

export default Component;
