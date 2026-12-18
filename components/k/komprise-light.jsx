import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wc6xrhh7d.css';
import '../../css/b/bvuicll2u.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wc6xrhh7d"/><path class="bvuicll2u"/>`,
		"fallback": "selfhst:komprise-light",
	});
}

export default Component;
