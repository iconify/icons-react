import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/cm3jc-gcl.css';
import '../../css/d/d1l1_4ydj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="cm3jc-gcl"/><path class="d1l1_4ydj"/></g>`,
		"fallback": "fmicon:eos-eos-broken",
	});
}

export default Component;
