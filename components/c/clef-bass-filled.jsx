import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/o/ol_pv6jip.css';
import '../../css/w/w5pv_2bae.css';
import '../../css/g/g819g5bvk.css';
import '../../css/w/wcug0hnsv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG6A9Lgbhu" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ol_pv6jip"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w5pv_2bae"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g819g5bvk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wcug0hnsv"/></g></mask><rect mask="url(#SVG6A9Lgbhu)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:clef-bass-filled",
	});
}

export default Component;
