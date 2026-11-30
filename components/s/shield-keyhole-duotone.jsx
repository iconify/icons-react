import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tp370bcfz.css';
import '../../css/m/m6nkjhiin.css';
import '../../css/p/p3sbm7fxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tp370bcfz"/><path class="m6nkjhiin"/><path class="tp370bcfz"/><path class="p3sbm7fxg"/></g>`,
		"fallback": "kineticons:shield-keyhole-duotone",
	});
}

export default Component;
