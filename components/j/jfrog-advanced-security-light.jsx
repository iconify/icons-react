import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w52a47xjo.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w52a47xjo"/>`,
		"fallback": "selfhst:jfrog-advanced-security-light",
	});
}

export default Component;
