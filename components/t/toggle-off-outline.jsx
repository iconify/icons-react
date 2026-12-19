import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r-kb71e0d.css';
import '../../css/s/sg7ofgcvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r-kb71e0d"/><path class="sg7ofgcvl"/></g>`,
		"fallback": "fmicon:toggle-off-outline",
	});
}

export default Component;
