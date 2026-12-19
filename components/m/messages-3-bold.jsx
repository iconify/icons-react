import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pc0qonyyg.css';
import '../../css/o/ozwzyxbjg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pc0qonyyg"/><path class="ozwzyxbjg"/></g>`,
		"fallback": "fmicon:messages-3-bold",
	});
}

export default Component;
