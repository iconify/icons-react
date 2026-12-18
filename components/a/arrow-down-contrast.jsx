import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k0fp9qs8z.css';
import '../../css/z/zcneurbrj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k0fp9qs8z"/><path class="zcneurbrj"/>`,
		"fallback": "pikaicons:arrow-down-contrast",
	});
}

export default Component;
