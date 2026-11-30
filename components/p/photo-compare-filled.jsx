import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ol3ucm98y.css';
import '../../css/s/sooxdtb0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ol3ucm98y"/><path class="sooxdtb0h"/></g>`,
		"fallback": "tabler:photo-compare-filled",
	});
}

export default Component;
