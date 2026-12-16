import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h8hjy0bot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h8hjy0bot"/>`,
		"fallback": "meteor-icons:layer",
	});
}

export default Component;
