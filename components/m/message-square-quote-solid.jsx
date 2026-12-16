import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mu5l4ob3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mu5l4ob3l"/>`,
		"fallback": "withicons:message-square-quote-solid",
	});
}

export default Component;
