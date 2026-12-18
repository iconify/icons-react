import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/isofzsbvg.css';
import '../../css/o/oz-k9obca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="isofzsbvg"/><path class="oz-k9obca"/>`,
		"fallback": "pikaicons:spotify-contrast",
	});
}

export default Component;
