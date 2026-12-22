import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nfa0tvb9k.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nfa0tvb9k"/>`,
		"fallback": "selfhst:myanonamouse",
	});
}

export default Component;
