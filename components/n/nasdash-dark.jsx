import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ck9n_0vnm.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ck9n_0vnm"/>`,
		"fallback": "selfhst:nasdash-dark",
	});
}

export default Component;
