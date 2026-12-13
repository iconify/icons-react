import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/soys9o5nv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="soys9o5nv"/>`,
		"fallback": "meteor-icons:whale",
	});
}

export default Component;
