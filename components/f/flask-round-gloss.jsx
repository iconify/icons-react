import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mnto-1b1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mnto-1b1m"/>`,
		"fallback": "withicons:flask-round-gloss",
	});
}

export default Component;
