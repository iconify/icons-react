import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tme-a3bop.css';
import '../../css/v/varaxet8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tme-a3bop"/><path class="varaxet8c"/>`,
		"fallback": "pikaicons:shield-check-duo-solid",
	});
}

export default Component;
