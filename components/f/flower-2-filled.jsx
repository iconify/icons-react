import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/a/a4rtf3bmo.css';
import '../../css/o/ogahqnwjw.css';
import '../../css/o/og5_9h0jm.css';
import '../../css/q/qr4t7kboo.css';
import '../../css/i/io-l5yb_y.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGccqB5ccn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a4rtf3bmo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ogahqnwjw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="og5_9h0jm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qr4t7kboo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="io-l5yb_y"/></g></mask><rect mask="url(#SVGccqB5ccn)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:flower-2-filled",
	});
}

export default Component;
