import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qj3kt6bdj.css';
import '../../css/t/tipc3dipb.css';
import '../../css/h/hn1zjpbvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qj3kt6bdj"/><path class="tipc3dipb"/><path class="hn1zjpbvq"/></g>`,
		"fallback": "fmicon:link-3-broken",
	});
}

export default Component;
