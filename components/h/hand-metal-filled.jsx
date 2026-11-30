import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/ksga3duna.css';
import '../../css/c/ch313wscp.css';
import '../../css/j/jscqfoerz.css';
import '../../css/b/bja2ixbyl.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGr96chdhu" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ksga3duna"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ch313wscp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jscqfoerz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bja2ixbyl"/></g></mask><rect mask="url(#SVGr96chdhu)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:hand-metal-filled",
	});
}

export default Component;
