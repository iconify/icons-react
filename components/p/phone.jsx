import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pco04m16j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pco04m16j"/>`,
		"fallback": "pikaicons:phone",
	});
}

export default Component;
