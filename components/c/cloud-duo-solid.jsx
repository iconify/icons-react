import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pg3p77znv.css';
import '../../css/r/r2x_kgbzr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pg3p77znv"/><path class="r2x_kgbzr"/>`,
		"fallback": "pikaicons:cloud-duo-solid",
	});
}

export default Component;
