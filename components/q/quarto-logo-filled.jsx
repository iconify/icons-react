import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zbj-5lb9k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zbj-5lb9k"/>`,
		"fallback": "kineticons:quarto-logo-filled",
	});
}

export default Component;
