import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nllu60b9v.css';
import '../../css/v/vchdbee2q.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/r/rozi9cc9z.css';
import '../../css/v/vyvb9qbtm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nllu60b9v"/><path class="vchdbee2q"/><path class="sxs-rfblv"/><path class="rozi9cc9z"/><path class="vyvb9qbtm"/></g>`,
		"fallback": "kineticons:flag-off-duotone",
	});
}

export default Component;
