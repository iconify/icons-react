import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hon1u38tm.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hon1u38tm"/>`,
		"fallback": "selfhst:temps-dark",
	});
}

export default Component;
