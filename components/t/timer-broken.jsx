import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/offr47b5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="offr47b5m"/>`,
		"fallback": "fmicon:timer-broken",
	});
}

export default Component;
