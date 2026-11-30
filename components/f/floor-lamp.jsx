import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/isofzgblf.css';
import '../../css/y/yr-92pb3l.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="isofzgblf"/><path class="yr-92pb3l"/></g>`,
		"fallback": "kubai-duotone:floor-lamp",
	});
}

export default Component;
