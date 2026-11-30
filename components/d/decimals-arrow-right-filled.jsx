import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/f/fl5_0d25c.css';
import '../../css/x/x791ljixy.css';
import '../../css/x/x17ka6xqt.css';
import '../../css/z/zd-awp3in.css';
import '../../css/f/f23-nywoq.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGCwVB2cgp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fl5_0d25c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x791ljixy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x17ka6xqt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zd-awp3in"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="f23-nywoq"/></g></mask><rect mask="url(#SVGCwVB2cgp)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:decimals-arrow-right-filled",
	});
}

export default Component;
