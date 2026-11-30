import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jvp63liin.css';
import '../../css/w/w85579b-s.css';
import '../../css/o/o2h5asb-v.css';
import '../../css/n/natorxhie.css';
import '../../css/p/pg28r4vlv.css';
import '../../css/h/ha6qyjbyq.css';
import '../../css/l/l88jzu0nn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG0EIZgcKP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jvp63liin"/></mask><mask id="SVGp8prle9p" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w85579b-s"/></mask><g mask="url(#SVG0EIZgcKP)"><path class="o2h5asb-v"/></g><g mask="url(#SVGp8prle9p)"><path class="natorxhie"/></g><path class="pg28r4vlv"/><path class="ha6qyjbyq"/><path class="l88jzu0nn"/></g>`,
		"fallback": "kineticons:layers-arrow-up-filled",
	});
}

export default Component;
