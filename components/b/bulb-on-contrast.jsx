import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dhdj1qb9o.css';
import '../../css/v/vdbs11b7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dhdj1qb9o"/><path class="vdbs11b7b"/>`,
		"fallback": "pikaicons:bulb-on-contrast",
	});
}

export default Component;
