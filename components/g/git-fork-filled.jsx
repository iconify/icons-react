import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/f/fc5dx3bod.css';
import '../../css/z/z1_2f3d9v.css';
import '../../css/c/cz86owbqn.css';
import '../../css/m/m-cq36plb.css';
import '../../css/r/rrzohjbez.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG9JNGTdht" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fc5dx3bod"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z1_2f3d9v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cz86owbqn"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m-cq36plb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rrzohjbez"/></g></mask><rect mask="url(#SVG9JNGTdht)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:git-fork-filled",
	});
}

export default Component;
