import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/av0ssbc3f.css';
import '../../css/m/m6j9r7q0k.css';
import '../../css/j/jbzl1pb6d.css';
import '../../css/r/rp5tnubzi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGiToG1dds" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="av0ssbc3f"/></mask><g mask="url(#SVGiToG1dds)"><path class="m6j9r7q0k"/><path class="jbzl1pb6d"/></g><path class="rp5tnubzi"/></g>`,
		"fallback": "kineticons:trash-filled",
	});
}

export default Component;
