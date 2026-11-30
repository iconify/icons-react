import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/twybrn3tn.css';
import '../../css/f/fm8rfubsf.css';
import '../../css/r/rc-f9_wgk.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGCoMS5b5i" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="twybrn3tn"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fm8rfubsf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rc-f9_wgk"/></g></mask><rect mask="url(#SVGCoMS5b5i)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:file-stack-filled",
	});
}

export default Component;
