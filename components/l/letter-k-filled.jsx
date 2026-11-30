import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/f/fnd7xmjvk.css';
import '../../css/i/i4qhi8b3h.css';
import '../../css/w/wo23ajbmh.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGqQzddeuI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fnd7xmjvk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="i4qhi8b3h"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wo23ajbmh"/></g></mask><rect mask="url(#SVGqQzddeuI)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:letter-k-filled",
	});
}

export default Component;
