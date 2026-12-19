import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/djpicdbes.css';
import '../../css/j/jd86sun9z.css';
import '../../css/e/e9jv18gav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="djpicdbes"/><path class="jd86sun9z"/><path class="e9jv18gav"/></g>`,
		"fallback": "fmicon:warning-2-twotone",
	});
}

export default Component;
