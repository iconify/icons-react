import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/x4kwi3b7d.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/m/mc8-p4bah.css';
import '../../css/g/gmkzlvk5r.css';
import '../../css/t/tp561pbmx.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/p/p1uo4pwjj.css';
import '../../css/a/azswvzbma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGXtrLCdWo" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="x4kwi3b7d"/><path class="uo2gp_b6b"/></mask><mask id="SVGrLnxAd4g" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="mc8-p4bah"/></mask><g mask="url(#SVGXtrLCdWo)"><path class="gmkzlvk5r"/></g><g mask="url(#SVGrLnxAd4g)"><path class="tp561pbmx"/></g><g mask="url(#SVGrLnxAd4g)"><path class="sxs-rfblv"/></g><path class="p1uo4pwjj"/><path class="azswvzbma"/></g>`,
		"fallback": "kineticons:camera-off-filled",
	});
}

export default Component;
