import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h1dnre5cz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path transform="translate(6)" class="h1dnre5cz"/>`,
		"fallback": "kubai-line:speaker",
	});
}

export default Component;
