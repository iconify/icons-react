import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_fp56b5q.css';
import '../../css/e/edjo-zvpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t_fp56b5q"/><path class="edjo-zvpd"/>`,
		"fallback": "pikaicons:camera",
	});
}

export default Component;
