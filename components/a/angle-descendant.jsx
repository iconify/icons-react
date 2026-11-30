import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tnl2s2cnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tnl2s2cnr"/>`,
		"fallback": "esoteric:angle-descendant",
	});
}

export default Component;
