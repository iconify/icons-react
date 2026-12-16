import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddvgu8bvv.css';
import '../../css/i/i67blccqe.css';
import '../../css/x/x2ig_iekl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ddvgu8bvv"><path class="i67blccqe"/><path class="x2ig_iekl"/></g>`,
		"fallback": "hugeicons:lamp-floor",
	});
}

export default Component;
