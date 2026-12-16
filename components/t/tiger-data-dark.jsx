import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yk_67zbda.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yk_67zbda"/>`,
		"fallback": "selfhst:tiger-data-dark",
	});
}

export default Component;
