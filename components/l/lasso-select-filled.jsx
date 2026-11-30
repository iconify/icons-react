import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/gq2vj8bts.css';
import '../../css/v/vacb_bclb.css';
import '../../css/v/vzo9kwb5v.css';
import '../../css/g/g8il54r6z.css';
import '../../css/a/a664i5b6y.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGMHuFmbGq" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gq2vj8bts"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vacb_bclb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vzo9kwb5v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g8il54r6z"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a664i5b6y"/></g></mask><rect mask="url(#SVGMHuFmbGq)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:lasso-select-filled",
	});
}

export default Component;
