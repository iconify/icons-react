import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/g7etc1nyd.css';
import '../../css/n/n-gb79b9i.css';
import '../../css/l/l9nc7mizg.css';
import '../../css/w/wzbtc512b.css';
import '../../css/r/ry8v7ffhn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGCFaUgdav" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="g7etc1nyd"/></mask><g mask="url(#SVGCFaUgdav)"><path class="n-gb79b9i"/><path class="l9nc7mizg"/><path class="wzbtc512b"/></g><path class="ry8v7ffhn"/></g>`,
		"fallback": "kineticons:circle-gauge-filled",
	});
}

export default Component;
