import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k4lh7-7na.css';
import '../../css/v/v8xm1dbcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k4lh7-7na"/><path class="v8xm1dbcf"/></g>`,
		"fallback": "biskit:power",
	});
}

export default Component;
