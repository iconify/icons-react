import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/l4piswewn.css';
import '../../css/n/nok4zacfl.css';
import '../../css/w/wbwp0cbuy.css';
import '../../css/h/h73e3acdh.css';
import '../../css/e/edjpqgbrj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGSBuFudbw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l4piswewn"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nok4zacfl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wbwp0cbuy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h73e3acdh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="edjpqgbrj"/></g></mask><rect mask="url(#SVGSBuFudbw)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:shuffle-filled",
	});
}

export default Component;
