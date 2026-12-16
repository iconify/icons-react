import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e4p18j2ox.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e4p18j2ox"/>`,
		"fallback": "meteor-icons:thumbs-up",
	});
}

export default Component;
