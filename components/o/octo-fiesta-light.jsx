import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n_ak6fb-c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n_ak6fb-c"/>`,
		"fallback": "selfhst:octo-fiesta-light",
	});
}

export default Component;
