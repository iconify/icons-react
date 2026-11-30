import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/b4kxtotts.css';
import '../../css/y/yetb_rehr.css';
import '../../css/b/bml0adb0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGFlUPrbml" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="b4kxtotts"/></mask><g mask="url(#SVGFlUPrbml)"><path class="yetb_rehr"/><path class="bml0adb0x"/></g></g>`,
		"fallback": "kineticons:avocado-filled",
	});
}

export default Component;
