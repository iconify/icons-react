import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/fccxs7b6o.css';
import '../../css/h/hu_9g59pu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="fccxs7b6o"/><path class="hu_9g59pu"/></g>`,
		"fallback": "fmicon:xrp-xrp",
	});
}

export default Component;
