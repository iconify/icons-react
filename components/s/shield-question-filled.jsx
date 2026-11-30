import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dpsig8b9x.css';
import '../../css/z/z8pl0nviv.css';
import '../../css/c/cbcb_iydf.css';
import '../../css/t/tp370bcfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGaKDPiKRX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dpsig8b9x"/><path class="z8pl0nviv"/></mask><g mask="url(#SVGaKDPiKRX)"><path class="cbcb_iydf"/><path class="tp370bcfz"/></g></g>`,
		"fallback": "kineticons:shield-question-filled",
	});
}

export default Component;
