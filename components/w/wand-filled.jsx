import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gpfi7vw0u.css';
import '../../css/n/nep9skb7w.css';
import '../../css/t/teg67p1xc.css';
import '../../css/l/llodcgbcl.css';
import '../../css/g/g22ksobnl.css';
import '../../css/e/ekpv52oqp.css';
import '../../css/f/f4h7dlbmh.css';
import '../../css/o/oz4ikv53r.css';
import '../../css/m/mqecgj1ch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGIAzVxeyL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gpfi7vw0u"/></mask><g mask="url(#SVGIAzVxeyL)"><path class="nep9skb7w"/><path class="teg67p1xc"/></g><path class="llodcgbcl"/><path class="g22ksobnl"/><path class="ekpv52oqp"/><path class="f4h7dlbmh"/><path class="oz4ikv53r"/><path class="mqecgj1ch"/></g>`,
		"fallback": "kineticons:wand-filled",
	});
}

export default Component;
