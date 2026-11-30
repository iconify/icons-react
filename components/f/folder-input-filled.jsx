import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/v93o9acdo.css';
import '../../css/h/hjw-1gbdm.css';
import '../../css/n/nudoed6bq.css';
import '../../css/z/zut48rrpj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGbblsN0CF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="v93o9acdo"/><path class="hjw-1gbdm"/></mask><g mask="url(#SVGbblsN0CF)"><path class="nudoed6bq"/></g><path class="zut48rrpj"/></g>`,
		"fallback": "kineticons:folder-input-filled",
	});
}

export default Component;
