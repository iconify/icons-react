import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jq6zxb9_e.css';
import '../../css/o/otal_lblj.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGJQknBcNN" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jq6zxb9_e"/><path class="otal_lblj"/></mask><g mask="url(#SVGJQknBcNN)"><path class="cbcb_iydf"/><path class="tp370bcfz"/></g></g>`,
		"fallback": "kineticons:shield-keyhole-filled",
	});
}

export default Component;
