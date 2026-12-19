import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/os-ar-cbf.css';
import '../../css/m/mtjm4xb2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="os-ar-cbf"/><path class="mtjm4xb2e"/></g>`,
		"fallback": "fmicon:line-arrow-left",
	});
}

export default Component;
