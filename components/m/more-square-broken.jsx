import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ama8mzbrv.css';
import '../../css/y/yhm3ergsu.css';
import '../../css/y/yel7nqk4w.css';
import '../../css/y/yfktqp9rd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ama8mzbrv"/><path class="yhm3ergsu"/><path class="yel7nqk4w"/><path class="yfktqp9rd"/></g>`,
		"fallback": "fmicon:more-square-broken",
	});
}

export default Component;
