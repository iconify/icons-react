import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nkw32-94x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nkw32-94x"/>`,
		"fallback": "meteor-icons:android",
	});
}

export default Component;
