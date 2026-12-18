import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ime0s6ukw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="ime0s6ukw"/>`,
		"fallback": "pikaicons:instagram-solid",
	});
}

export default Component;
