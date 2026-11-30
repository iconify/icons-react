import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/o/on7zzb94y.css';
import '../../css/v/vn0-hnbjj.css';
import '../../css/y/ya63gjbgo.css';
import '../../css/j/j14uf_bjj.css';
import '../../css/l/l2xogla2k.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGGj8sqbvG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="on7zzb94y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vn0-hnbjj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ya63gjbgo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="j14uf_bjj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l2xogla2k"/></g></mask><rect mask="url(#SVGGj8sqbvG)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:drafting-compass-filled",
	});
}

export default Component;
