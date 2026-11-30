import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/huielkb4w.css';
import '../../css/x/xn45b38rc.css';
import '../../css/h/h1ourtf8a.css';
import '../../css/r/rtkoqabfr.css';
import '../../css/n/nh-9zpplr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGAcRNPbvC" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="huielkb4w"/><path class="xn45b38rc"/><path class="h1ourtf8a"/></mask><g mask="url(#SVGAcRNPbvC)"><path class="rtkoqabfr"/><path class="nh-9zpplr"/></g></g>`,
		"fallback": "kineticons:chef-hat-filled",
	});
}

export default Component;
