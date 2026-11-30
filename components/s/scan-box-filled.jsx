import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/e/etsi054qe.css';
import '../../css/q/q_4zbdg2i.css';
import '../../css/e/e57mllb1i.css';
import '../../css/f/fcazsdb1u.css';
import '../../css/b/bxva34boi.css';
import '../../css/b/bm2xoybqz.css';
import '../../css/p/pp2rfmb2h.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGRUxG4dAn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="etsi054qe"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="q_4zbdg2i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e57mllb1i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fcazsdb1u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bxva34boi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bm2xoybqz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pp2rfmb2h"/></g></mask><rect mask="url(#SVGRUxG4dAn)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:scan-box-filled",
	});
}

export default Component;
