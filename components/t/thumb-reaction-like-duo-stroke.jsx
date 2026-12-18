import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/we8s-ldoq.css';
import '../../css/v/v9po4wj4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="we8s-ldoq"/><path class="v9po4wj4z"/>`,
		"fallback": "pikaicons:thumb-reaction-like-duo-stroke",
	});
}

export default Component;
