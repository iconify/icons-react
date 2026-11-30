import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/vu7zgc8gt.css';
import '../../css/p/pcklzm9pk.css';
import '../../css/y/yppf1sb7c.css';
import '../../css/r/rmha662jo.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGzv6YZbrp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vu7zgc8gt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pcklzm9pk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yppf1sb7c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rmha662jo"/></g></mask><rect mask="url(#SVGzv6YZbrp)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:music-notes-filled",
	});
}

export default Component;
