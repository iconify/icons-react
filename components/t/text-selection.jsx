import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxtw3cbwh.css';
import '../../css/n/na0jo_pto.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pxtw3cbwh"/><path class="na0jo_pto"/></g>`,
		"fallback": "biskit:text-selection",
	});
}

export default Component;
