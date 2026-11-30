import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/hsi2se4pz.css';
import '../../css/v/vmcfkac8y.css';
import '../../css/n/n0kjckbcr.css';
import '../../css/i/imnpv8ujy.css';
import '../../css/g/ggewrd3dr.css';
import '../../css/g/g3omjmmeq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGD5ZKHevz" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hsi2se4pz"/><path class="vmcfkac8y"/></mask><g mask="url(#SVGD5ZKHevz)"><path class="n0kjckbcr"/><path class="imnpv8ujy"/><path class="ggewrd3dr"/></g><path class="g3omjmmeq"/></g>`,
		"fallback": "kineticons:newspaper-filled",
	});
}

export default Component;
