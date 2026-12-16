import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vjxp5l7rh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vjxp5l7rh"/>`,
		"fallback": "meteor-icons:floppy-disk",
	});
}

export default Component;
