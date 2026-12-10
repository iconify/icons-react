import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yzlgo-bic.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yzlgo-bic"/>`,
		"fallback": "selfhst:klique-light",
	});
}

export default Component;
