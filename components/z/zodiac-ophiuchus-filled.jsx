import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/x/x40cfrb2b.css';
import '../../css/b/blil4ds5p.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGI99ILexA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x40cfrb2b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="blil4ds5p"/></g></mask><rect mask="url(#SVGI99ILexA)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:zodiac-ophiuchus-filled",
	});
}

export default Component;
