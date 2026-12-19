import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gugq_vbkd.css';
import '../../css/w/wvf7wcb6h.css';
import '../../css/a/a-v36ng-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gugq_vbkd"/><path class="wvf7wcb6h"/><path class="a-v36ng-d"/></g>`,
		"fallback": "fmicon:slider-vertical",
	});
}

export default Component;
