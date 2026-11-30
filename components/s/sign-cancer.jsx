import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xfq3ie5eb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xfq3ie5eb"/>`,
		"fallback": "esoteric:sign-cancer",
	});
}

export default Component;
