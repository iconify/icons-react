import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/c/cfaab4b5u.css';
import '../../css/p/puxuo_b7l.css';
import '../../css/w/won7mvwkf.css';
import '../../css/o/opd7-jwhq.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGP3RTGb0o" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cfaab4b5u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="puxuo_b7l"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="won7mvwkf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="opd7-jwhq"/></g></mask><rect mask="url(#SVGP3RTGb0o)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:hash-filled",
	});
}

export default Component;
