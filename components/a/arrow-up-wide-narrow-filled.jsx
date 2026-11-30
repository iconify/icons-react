import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/yw227t0mb.css';
import '../../css/w/wd-bv-4yv.css';
import '../../css/g/g9c4ykb9u.css';
import '../../css/n/n6em9757o.css';
import '../../css/r/rb2y4xbps.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGn1SitcUB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yw227t0mb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wd-bv-4yv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g9c4ykb9u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n6em9757o"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rb2y4xbps"/></g></mask><rect mask="url(#SVGn1SitcUB)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-up-wide-narrow-filled",
	});
}

export default Component;
