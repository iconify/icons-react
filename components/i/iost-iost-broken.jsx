import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/fmqelaceq.css';
import '../../css/x/x12_yobzw.css';
import '../../css/f/febui2q6m.css';
import '../../css/l/l981j0bcs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="fmqelaceq"/><path class="x12_yobzw"/><path class="febui2q6m"/><path class="l981j0bcs"/></g>`,
		"fallback": "fmicon:iost-iost-broken",
	});
}

export default Component;
