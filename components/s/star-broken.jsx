import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nn8dlbcru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nn8dlbcru"/>`,
		"fallback": "fmicon:star-broken",
	});
}

export default Component;
