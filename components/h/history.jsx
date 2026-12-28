import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oib-aybpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oib-aybpg"/>`,
		"fallback": "meteor-icons:history",
	});
}

export default Component;
