import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/ffbn-0p0y.css';
import '../../css/q/qcp732bgp.css';
import '../../css/g/gdrkvubgi.css';
import '../../css/u/uilgr-blv.css';
import '../../css/a/agx56bc7q.css';
import '../../css/k/kng8cebte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ffbn-0p0y"/><path class="qcp732bgp"/><path class="gdrkvubgi"/><path class="uilgr-blv"/><path class="agx56bc7q"/><path class="kng8cebte"/></g>`,
		"fallback": "kineticons:save-plus-duotone",
	});
}

export default Component;
