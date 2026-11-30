import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/a/a6tpycbpp.css';
import '../../css/b/bxgn21bls.css';
import '../../css/g/gcalxb98a.css';
import '../../css/q/qtxvlht3c.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG5KbAscBM" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a6tpycbpp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bxgn21bls"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gcalxb98a"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qtxvlht3c"/></g></mask><rect mask="url(#SVG5KbAscBM)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:yen-filled",
	});
}

export default Component;
