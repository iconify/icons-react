import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w74d0s6mk.css';
import '../../css/j/j3ur0kltw.css';
import '../../css/e/ejisfvdhu.css';
import '../../css/m/mmaagwbhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w74d0s6mk"/><path class="j3ur0kltw"/><path class="ejisfvdhu"/><path class="mmaagwbhc"/></g>`,
		"fallback": "fmicon:maximize-2-twotone",
	});
}

export default Component;
