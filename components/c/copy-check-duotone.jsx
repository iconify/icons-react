import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pn1hbltyw.css';
import '../../css/t/tq8xazbqw.css';
import '../../css/z/zlf7r1kic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pn1hbltyw"/><path class="tq8xazbqw"/><path class="pn1hbltyw"/><path class="zlf7r1kic"/></g>`,
		"fallback": "kineticons:copy-check-duotone",
	});
}

export default Component;
