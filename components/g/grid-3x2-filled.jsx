import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/sh48gqu0h.css';
import '../../css/z/zy_3w9b0a.css';
import '../../css/v/vv2-7gbrp.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG5UHCHd0S" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="sh48gqu0h"/><path class="zy_3w9b0a"/><path class="vv2-7gbrp"/></mask><g mask="url(#SVG5UHCHd0S)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:grid-3x2-filled",
	});
}

export default Component;
