import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yz647rfmn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yz647rfmn"/>`,
		"fallback": "meteor-icons:trending-up",
	});
}

export default Component;
