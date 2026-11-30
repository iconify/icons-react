import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xnbponb2o.css';
import '../../css/k/kogz9siig.css';
import '../../css/f/fma6wn9dv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xnbponb2o"/><path class="kogz9siig"/><path class="fma6wn9dv"/></g>`,
		"fallback": "kubai-line:bluetooth-connected",
	});
}

export default Component;
