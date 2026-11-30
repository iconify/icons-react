import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hhu5n3b3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hhu5n3b3c"/>`,
		"fallback": "kineticons:nginx-logo-filled",
	});
}

export default Component;
