import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/x/x64w0obso.css';
import '../../css/l/lnr7lqbcg.css';
import '../../css/s/stdfjj3wr.css';
import '../../css/n/n4drtnbcu.css';
import '../../css/n/n50_7sbat.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGWnxzicjp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x64w0obso"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lnr7lqbcg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="stdfjj3wr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n4drtnbcu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n50_7sbat"/></g></mask><rect mask="url(#SVGWnxzicjp)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:align-objects-center-filled",
	});
}

export default Component;
