import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vx3d2jbwv.css';
import '../../css/h/hld_5ccvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vx3d2jbwv"/><path class="hld_5ccvz"/>`,
		"fallback": "pikaicons:home-alt-solid",
	});
}

export default Component;
