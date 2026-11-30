import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/y/yc8qo8o1u.css';
import '../../css/j/jyy987bac.css';
import '../../css/j/j9xcj-jwz.css';
import '../../css/v/veojbacef.css';
import '../../css/p/p3g_bpgii.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGSLDmOckI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="yc8qo8o1u"/><path class="jyy987bac"/></mask><g mask="url(#SVGSLDmOckI)"><path class="j9xcj-jwz"/><path class="veojbacef"/></g><path class="p3g_bpgii"/></g>`,
		"fallback": "kineticons:briefcase-business-filled",
	});
}

export default Component;
