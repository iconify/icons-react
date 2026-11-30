import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/z_fuppbxa.css';
import '../../css/q/q6eafnrst.css';
import '../../css/s/squvz7s8x.css';
import '../../css/h/h5aasnoaq.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGB1hxEdKY" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z_fuppbxa"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="q6eafnrst"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="squvz7s8x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h5aasnoaq"/></g></mask><rect mask="url(#SVGB1hxEdKY)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:link-off-filled",
	});
}

export default Component;
