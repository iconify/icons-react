import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/s2otp9flj.css';
import '../../css/p/p3ntj0cbi.css';
import '../../css/c/c438ceftc.css';
import '../../css/m/mlhk78k2d.css';
import '../../css/f/fhdqa3bka.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGRgSSfWUu" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s2otp9flj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p3ntj0cbi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c438ceftc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mlhk78k2d"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fhdqa3bka"/></g></mask><rect mask="url(#SVGRgSSfWUu)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:plug-socket-filled",
	});
}

export default Component;
