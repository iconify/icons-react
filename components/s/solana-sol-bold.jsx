import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gy9uc8bmc.css';
import '../../css/r/r9q0cdb2z.css';
import '../../css/e/e0u20ybde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gy9uc8bmc"/><path class="r9q0cdb2z"/><path class="e0u20ybde"/></g>`,
		"fallback": "fmicon:solana-sol-bold",
	});
}

export default Component;
