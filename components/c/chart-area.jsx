import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/au90mvb_f.css';
import '../../css/a/au79oibop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="au90mvb_f"/><path class="au79oibop"/></g>`,
		"fallback": "matita:chart-area",
	});
}

export default Component;
