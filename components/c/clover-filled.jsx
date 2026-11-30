import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/m/mnhax5bfj.css';
import '../../css/d/damaepb7b.css';
import '../../css/t/tyjspybds.css';
import '../../css/o/o1mfv8oam.css';
import '../../css/i/i-ovag4fh.css';
import '../../css/u/ubgnv6zjs.css';
import '../../css/c/cc-ix0k9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGV0THldcu" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="mnhax5bfj"/><path class="damaepb7b"/></mask><mask id="SVG0z69LeCi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tyjspybds"/></mask><g mask="url(#SVGV0THldcu)"><path class="o1mfv8oam"/><path class="i-ovag4fh"/></g><g mask="url(#SVG0z69LeCi)"><path class="ubgnv6zjs"/></g><g mask="url(#SVG0z69LeCi)"><path class="cc-ix0k9t"/></g></g>`,
		"fallback": "kineticons:clover-filled",
	});
}

export default Component;
