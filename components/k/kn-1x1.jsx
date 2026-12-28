import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ry8j2ubni.css';
import '../../css/w/w5vt7qbhh.css';
import '../../css/h/hc8o4cbgb.css';
import '../../css/x/x5mvg8b9t.css';
import '../../css/a/akkxipbzw.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ry8j2ubni"/><path class="w5vt7qbhh"/><path class="hc8o4cbgb"/><path class="x5mvg8b9t"/><path class="akkxipbzw"/>`,
		"fallback": "flag:kn-1x1",
	});
}

export default Component;
