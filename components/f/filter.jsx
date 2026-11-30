import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/o/oddp5vbzq.css';
import '../../css/j/j-0qxwbfw.css';
import '../../css/o/okx8i9bzc.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="oddp5vbzq"/><path class="j-0qxwbfw"/><path class="okx8i9bzc"/></g>`,
		"fallback": "kubai-duotone:filter",
	});
}

export default Component;
