import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/g0y1fdd3b.css';
import '../../css/f/fbwoqnbig.css';
import '../../css/n/nmszdnbbz.css';
import '../../css/z/z8fss-bpf.css';
import '../../css/z/zdv-azbbz.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGn4qu0cCX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g0y1fdd3b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fbwoqnbig"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nmszdnbbz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z8fss-bpf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zdv-azbbz"/></g></mask><rect mask="url(#SVGn4qu0cCX)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:grab-filled",
	});
}

export default Component;
