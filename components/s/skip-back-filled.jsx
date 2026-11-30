import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lt6busmqi.css';
import '../../css/u/urpnajb8c.css';
import '../../css/l/lalgynafb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lt6busmqi"/><path class="urpnajb8c"/><path class="lalgynafb"/></g>`,
		"fallback": "kineticons:skip-back-filled",
	});
}

export default Component;
