import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/udjlv6j6k.css';
import '../../css/a/azj37obeu.css';
import '../../css/a/a9y-o92yv.css';
import '../../css/t/tx4x8nmws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="udjlv6j6k"/><path class="azj37obeu"/><path class="udjlv6j6k"/><path class="a9y-o92yv"/><path class="tx4x8nmws"/></g>`,
		"fallback": "kineticons:chart-radar-duotone",
	});
}

export default Component;
