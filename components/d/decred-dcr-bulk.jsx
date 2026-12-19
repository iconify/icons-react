import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/my-0f5bhp.css';
import '../../css/l/lw3mjoqcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="my-0f5bhp"/><path class="lw3mjoqcf"/></g>`,
		"fallback": "fmicon:decred-dcr-bulk",
	});
}

export default Component;
