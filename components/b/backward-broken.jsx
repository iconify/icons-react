import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/ru3edqb1g.css';
import '../../css/o/okyswhmlc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ru3edqb1g"/><path class="okyswhmlc"/></g>`,
		"fallback": "fmicon:backward-broken",
	});
}

export default Component;
