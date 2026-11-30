import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hmgen9bgf.css';
import '../../css/r/r0ti1h-gn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hmgen9bgf"/><path class="r0ti1h-gn"/></g>`,
		"fallback": "kubai-duotone:sd-card",
	});
}

export default Component;
