import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fg7t4ssyf.css';
import '../../css/l/lgk1rvb8o.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fg7t4ssyf"/><path class="lgk1rvb8o"/></g>`,
		"fallback": "kubai-duotone:chart-radar",
	});
}

export default Component;
