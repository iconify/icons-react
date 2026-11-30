import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/fy3_edvua.css';
import '../../css/n/nm1_bvblz.css';
import '../../css/f/f2msi9_2n.css';
import '../../css/j/ji96y7sxn.css';
import '../../css/j/jhqy64-ot.css';
import '../../css/g/gmmc35f2l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGDZXmJzfg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="fy3_edvua"/></mask><g mask="url(#SVGDZXmJzfg)"><path class="nm1_bvblz"/><path class="f2msi9_2n"/><path class="ji96y7sxn"/></g><path class="jhqy64-ot"/><path class="gmmc35f2l"/></g>`,
		"fallback": "kineticons:mail-badge-filled",
	});
}

export default Component;
