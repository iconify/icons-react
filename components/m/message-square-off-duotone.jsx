import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q3vjq_b6h.css';
import '../../css/f/flkwrxb6f.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/g/gzk_0n7kl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q3vjq_b6h"/><path class="flkwrxb6f"/><path class="sxs-rfblv"/><path class="gzk_0n7kl"/></g>`,
		"fallback": "kineticons:message-square-off-duotone",
	});
}

export default Component;
