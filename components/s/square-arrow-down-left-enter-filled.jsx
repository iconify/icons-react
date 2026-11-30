import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pwftcbaed.css';
import '../../css/f/fw8ws4bcv.css';
import '../../css/v/vi1e-wbdu.css';
import '../../css/h/hkyygkb3y.css';
import '../../css/w/wuiuqcb-u.css';
import '../../css/v/vdtn3ubxv.css';
import '../../css/v/v75cyxw8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGyOjNeb2Y" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pwftcbaed"/><path class="fw8ws4bcv"/></mask><mask id="SVGDirNAbVQ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vi1e-wbdu"/></mask><g mask="url(#SVGyOjNeb2Y)"><path class="hkyygkb3y"/></g><g mask="url(#SVGDirNAbVQ)"><path class="wuiuqcb-u"/></g><g mask="url(#SVGDirNAbVQ)"><path class="vdtn3ubxv"/></g><path class="v75cyxw8w"/></g>`,
		"fallback": "kineticons:square-arrow-down-left-enter-filled",
	});
}

export default Component;
