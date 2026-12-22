import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e028j4bym.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e028j4bym"/>`,
		"fallback": "selfhst:bluecat-networks-dark",
	});
}

export default Component;
