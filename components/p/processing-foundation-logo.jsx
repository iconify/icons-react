import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zpqfivb6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zpqfivb6l"/>`,
		"fallback": "kineticons:processing-foundation-logo",
	});
}

export default Component;
