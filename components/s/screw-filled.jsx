import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/m/m-b_c9blf.css';
import '../../css/o/ohjvw6bdq.css';
import '../../css/r/r3ftx3brc.css';
import '../../css/u/um3wbxkhb.css';
import '../../css/u/uhxmdz5yj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGe9d8tcwc" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m-b_c9blf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ohjvw6bdq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r3ftx3brc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="um3wbxkhb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uhxmdz5yj"/></g></mask><rect mask="url(#SVGe9d8tcwc)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:screw-filled",
	});
}

export default Component;
