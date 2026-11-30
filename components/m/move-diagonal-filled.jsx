import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/w/wtp39sb4e.css';
import '../../css/u/urgbaxu0s.css';
import '../../css/w/wvha8hh3o.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGwfnFFcMn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wtp39sb4e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="urgbaxu0s"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wvha8hh3o"/></g></mask><rect mask="url(#SVGwfnFFcMn)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:move-diagonal-filled",
	});
}

export default Component;
