import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/e/e5fot2b8w.css';
import '../../css/e/ep-2zachu.css';
import '../../css/f/f-bp2hbkn.css';
import '../../css/o/opkjgccpe.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGX1Zwfbcq" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e5fot2b8w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ep-2zachu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="f-bp2hbkn"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="opkjgccpe"/></g></mask><rect mask="url(#SVGX1Zwfbcq)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:sword-filled",
	});
}

export default Component;
