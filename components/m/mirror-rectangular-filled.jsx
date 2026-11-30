import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/v6x7abb9x.css';
import '../../css/f/funw0k0me.css';
import '../../css/w/w419hbcof.css';
import '../../css/a/aehrlhbbr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGBiTDwdNP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="v6x7abb9x"/><path class="funw0k0me"/></mask><g mask="url(#SVGBiTDwdNP)"><path class="w419hbcof"/><path class="aehrlhbbr"/></g></g>`,
		"fallback": "kineticons:mirror-rectangular-filled",
	});
}

export default Component;
