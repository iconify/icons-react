import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/on-q1cc-x.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="on-q1cc-x"/>`,
		"fallback": "selfhst:citrix-dark",
	});
}

export default Component;
