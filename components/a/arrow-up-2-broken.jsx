import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qvkpydbyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qvkpydbyk"/>`,
		"fallback": "fmicon:arrow-up-2-broken",
	});
}

export default Component;
