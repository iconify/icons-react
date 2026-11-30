import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dq0zlrpgu.css';
import '../../css/x/xhrb5abga.css';
import '../../css/e/eehxxnbrl.css';
import '../../css/e/e3hk5689b.css';
import '../../css/q/qmcau5bza.css';
import '../../css/h/hnzy6qbxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGFgPOSdSq" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dq0zlrpgu"/><path class="xhrb5abga"/></mask><g mask="url(#SVGFgPOSdSq)"><path class="eehxxnbrl"/><path class="e3hk5689b"/><path class="qmcau5bza"/></g><path class="hnzy6qbxf"/></g>`,
		"fallback": "kineticons:cake-slice-filled",
	});
}

export default Component;
