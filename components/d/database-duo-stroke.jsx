import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/miu4g5bdd.css';
import '../../css/c/c2szncbdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="miu4g5bdd"/><path class="c2szncbdo"/>`,
		"fallback": "pikaicons:database-duo-stroke",
	});
}

export default Component;
