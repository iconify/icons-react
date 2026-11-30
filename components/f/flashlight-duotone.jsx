import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jwdtrs73e.css';
import '../../css/i/ipruotblm.css';
import '../../css/k/ki-5h0s5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jwdtrs73e"/><path class="ipruotblm"/><path class="jwdtrs73e"/><path class="ki-5h0s5c"/></g>`,
		"fallback": "kineticons:flashlight-duotone",
	});
}

export default Component;
