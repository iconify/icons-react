import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l6kbbtu7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="l6kbbtu7z"/>`,
		"fallback": "pikaicons:qr-solid",
	});
}

export default Component;
