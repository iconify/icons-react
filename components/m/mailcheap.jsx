import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipp724bti.css';
import '../../css/d/dhhb48b2c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ipp724bti"/><path class="dhhb48b2c"/>`,
		"fallback": "selfhst:mailcheap",
	});
}

export default Component;
