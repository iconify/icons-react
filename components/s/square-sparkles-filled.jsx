import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/sl510wb_j.css';
import '../../css/j/jkwklbb6x.css';
import '../../css/l/l5gwvvwml.css';
import '../../css/c/cjjs58blo.css';
import '../../css/j/jyv91lblq.css';
import '../../css/m/ms6j1db3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGJg5wbdFu" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="sl510wb_j"/><path class="jkwklbb6x"/></mask><g mask="url(#SVGJg5wbdFu)"><path class="l5gwvvwml"/><path class="cjjs58blo"/><path class="jyv91lblq"/></g><path class="ms6j1db3d"/></g>`,
		"fallback": "kineticons:square-sparkles-filled",
	});
}

export default Component;
