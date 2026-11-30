import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/ubk6xsblh.css';
import '../../css/z/z8pl0nviv.css';
import '../../css/h/hiapbjjlv.css';
import '../../css/x/x7dmu2bby.css';
import '../../css/q/qc-qo0m-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGwfBdgdbm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ubk6xsblh"/><path class="z8pl0nviv"/><path class="hiapbjjlv"/></mask><g mask="url(#SVGwfBdgdbm)"><path class="x7dmu2bby"/><path class="qc-qo0m-p"/></g></g>`,
		"fallback": "kineticons:house-wifi-filled",
	});
}

export default Component;
