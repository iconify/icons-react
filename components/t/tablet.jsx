import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/skp5-_qcp.css';
import '../../css/q/qdrogjabk.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="skp5-_qcp"/><path class="qdrogjabk"/></g>`,
		"fallback": "kubai-duotone:tablet",
	});
}

export default Component;
