import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ofafgdcqs.css';
import '../../css/q/qrarhmbxx.css';
import '../../css/n/nw9_60bka.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ofafgdcqs"/><path class="qrarhmbxx"/><path class="nw9_60bka"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:location-slash",
	});
}

export default Component;
