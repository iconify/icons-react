import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/th9tks5mx.css';
import '../../css/r/rka02lbmh.css';
import '../../css/j/j0zr1gv_e.css';
import '../../css/l/lk_bceryr.css';
import '../../css/y/y1qec7b1u.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/o/o-slvjo4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGIlg6mbNC" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="th9tks5mx"/></mask><mask id="SVGKABWzd4g" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rka02lbmh"/></mask><g mask="url(#SVGIlg6mbNC)"><path class="j0zr1gv_e"/></g><path class="lk_bceryr"/><g mask="url(#SVGKABWzd4g)"><path class="y1qec7b1u"/></g><path class="fqc6w8b5l"/><path class="o-slvjo4a"/></g>`,
		"fallback": "kineticons:briefcase-plus-filled",
	});
}

export default Component;
