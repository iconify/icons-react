import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/e/ebfe2acus.css';
import '../../css/r/rdjfllbip.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGbCNwjewr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ebfe2acus"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rdjfllbip"/></g></mask><rect mask="url(#SVGbCNwjewr)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:letter-t-filled",
	});
}

export default Component;
