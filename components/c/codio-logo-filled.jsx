import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/du30j7y0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="du30j7y0z"/>`,
		"fallback": "kineticons:codio-logo-filled",
	});
}

export default Component;
