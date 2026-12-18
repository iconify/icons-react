import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dk949rbjw.css';
import '../../css/e/edjo-zvpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dk949rbjw"/><path class="edjo-zvpd"/>`,
		"fallback": "pikaicons:camera-duo-solid",
	});
}

export default Component;
