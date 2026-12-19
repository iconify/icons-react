import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/se0bgcbbu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="se0bgcbbu"/>`,
		"fallback": "fmicon:chainlink-link-broken",
	});
}

export default Component;
