import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/a/amjj_fbyr.css';
import '../../css/v/v0fxdeben.css';
import '../../css/y/y9zno3b_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="amjj_fbyr"/><path class="v0fxdeben"/><path class="y9zno3b_s"/></g>`,
		"fallback": "kineticons:align-horizontal-space-around-duotone",
	});
}

export default Component;
