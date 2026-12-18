import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mun2a1scg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mun2a1scg"/>`,
		"fallback": "pikaicons:home-alt",
	});
}

export default Component;
