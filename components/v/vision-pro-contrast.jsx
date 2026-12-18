import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cobqbgd5u.css';
import '../../css/s/senfi6bto.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cobqbgd5u"/><path class="senfi6bto"/>`,
		"fallback": "pikaicons:vision-pro-contrast",
	});
}

export default Component;
