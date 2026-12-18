import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hgx0uz1ga.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hgx0uz1ga"/>`,
		"fallback": "pikaicons:vision-pro",
	});
}

export default Component;
