import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pbdhi2j9o.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pbdhi2j9o"/>`,
		"fallback": "selfhst:idno-dark",
	});
}

export default Component;
