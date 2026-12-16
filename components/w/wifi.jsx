import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s37iqejet.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s37iqejet"/>`,
		"fallback": "meteor-icons:wifi",
	});
}

export default Component;
