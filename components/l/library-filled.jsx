import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/w/wrpzubbun.css';
import '../../css/h/h-el3xdlg.css';
import '../../css/f/fi3iq199y.css';
import '../../css/r/r3faxubne.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG4pwibdXW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wrpzubbun"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h-el3xdlg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fi3iq199y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r3faxubne"/></g></mask><rect mask="url(#SVG4pwibdXW)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:library-filled",
	});
}

export default Component;
