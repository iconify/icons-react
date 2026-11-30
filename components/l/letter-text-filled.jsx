import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/w/w-ntgnbvq.css';
import '../../css/n/nuz6-76is.css';
import '../../css/r/rkhcgsbdl.css';
import '../../css/w/wmpdqwbus.css';
import '../../css/w/wy0o7wb_a.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGi0jPZcSf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w-ntgnbvq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nuz6-76is"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rkhcgsbdl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wmpdqwbus"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wy0o7wb_a"/></g></mask><rect mask="url(#SVGi0jPZcSf)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:letter-text-filled",
	});
}

export default Component;
