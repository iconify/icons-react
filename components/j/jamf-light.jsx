import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pf6r5_bbe.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pf6r5_bbe"/>`,
		"fallback": "selfhst:jamf-light",
	});
}

export default Component;
