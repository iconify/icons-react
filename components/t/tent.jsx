import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l8ergkb1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l8ergkb1i"/>`,
		"fallback": "meteor-icons:tent",
	});
}

export default Component;
