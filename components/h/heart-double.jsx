import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k-1v54ucv.css';
import '../../css/q/qtheaxway.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k-1v54ucv"/><path class="qtheaxway"/></g>`,
		"fallback": "biskit:heart-double",
	});
}

export default Component;
