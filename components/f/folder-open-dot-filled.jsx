import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w2e6pyb4t.css';
import '../../css/m/m05hdz1cw.css';
import '../../css/b/bozcviofp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGzlT3zccL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w2e6pyb4t"/></mask><g mask="url(#SVGzlT3zccL)"><path class="m05hdz1cw"/></g><path class="bozcviofp"/></g>`,
		"fallback": "kineticons:folder-open-dot-filled",
	});
}

export default Component;
