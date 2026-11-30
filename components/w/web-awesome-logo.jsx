import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q56_3oo7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q56_3oo7l"/>`,
		"fallback": "kineticons:web-awesome-logo",
	});
}

export default Component;
