import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zt2zcnteo.css';
import '../../css/h/ht2ilyb_h.css';
import '../../css/u/u0kxslbxd.css';
import '../../css/m/mhemkvj0k.css';
import '../../css/h/hhfsv1b7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGLrvqRcyk" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zt2zcnteo"/></mask><g mask="url(#SVGLrvqRcyk)"><path class="ht2ilyb_h"/></g><path class="u0kxslbxd"/><path class="mhemkvj0k"/><path class="hhfsv1b7b"/></g>`,
		"fallback": "kineticons:battery-charging-filled",
	});
}

export default Component;
