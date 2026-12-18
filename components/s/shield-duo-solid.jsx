import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tme-a3bop.css';
import '../../css/r/rwxp-rbkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tme-a3bop"/><path class="rwxp-rbkq"/>`,
		"fallback": "pikaicons:shield-duo-solid",
	});
}

export default Component;
