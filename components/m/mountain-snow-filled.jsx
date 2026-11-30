import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jywovnbmj.css';
import '../../css/g/gmvpt68hh.css';
import '../../css/s/soo78oz9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGlmJlBbvL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jywovnbmj"/></mask><g mask="url(#SVGlmJlBbvL)"><path class="gmvpt68hh"/><path class="soo78oz9i"/></g></g>`,
		"fallback": "kineticons:mountain-snow-filled",
	});
}

export default Component;
