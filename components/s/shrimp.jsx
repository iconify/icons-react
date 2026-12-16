import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gn1zwny_o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gn1zwny_o"/>`,
		"fallback": "meteor-icons:shrimp",
	});
}

export default Component;
