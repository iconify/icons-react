import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bj6cwobxf.css';
import '../../css/x/xz0g81b4x.css';
import '../../css/m/mjd-yfbar.css';
import '../../css/b/b6x2q5b1x.css';
import '../../css/x/xhhk44bxb.css';
import '../../css/r/ry3ixfbip.css';
import '../../css/j/jh9vsn9vr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGwwDPeGMG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bj6cwobxf"/><path class="xz0g81b4x"/></mask><mask id="SVGQw4sIcSJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="mjd-yfbar"/></mask><g mask="url(#SVGwwDPeGMG)"><path class="b6x2q5b1x"/><path class="xhhk44bxb"/></g><g mask="url(#SVGQw4sIcSJ)"><path class="ry3ixfbip"/></g><g mask="url(#SVGQw4sIcSJ)"><path class="jh9vsn9vr"/></g></g>`,
		"fallback": "kineticons:shrub-filled",
	});
}

export default Component;
