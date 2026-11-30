import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kbi__8bvq.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/q/q-31pobbi.css';
import '../../css/w/wlnpkzbea.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kbi__8bvq"/><path class="sxs-rfblv"/><path class="q-31pobbi"/><path class="wlnpkzbea"/></g>`,
		"fallback": "kineticons:message-off-duotone",
	});
}

export default Component;
