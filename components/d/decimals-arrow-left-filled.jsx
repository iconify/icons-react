import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/m/my4_q3l2t.css';
import '../../css/f/f24knubcv.css';
import '../../css/x/x17ka6xqt.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGpaxWOcDU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="my4_q3l2t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="f24knubcv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x17ka6xqt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="f23-nywoq"/></g></mask><rect mask="url(#SVGpaxWOcDU)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:decimals-arrow-left-filled",
	});
}

export default Component;
