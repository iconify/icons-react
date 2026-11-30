import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ic-w20bva.css';
import '../../css/c/c43zmxbmn.css';
import '../../css/m/m4vec2b7h.css';
import '../../css/u/uok9aifay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ic-w20bva"/><path class="c43zmxbmn"/><path class="m4vec2b7h"/><path class="uok9aifay"/></g>`,
		"fallback": "kineticons:user-filled",
	});
}

export default Component;
