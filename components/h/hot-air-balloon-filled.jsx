import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/in3bkmb-c.css';
import '../../css/k/kf91_eqny.css';
import '../../css/d/dxxbc7kcq.css';
import '../../css/c/c-ef0jbrz.css';
import '../../css/j/j58qcnbgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGU0wyjbJG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="in3bkmb-c"/></mask><g mask="url(#SVGU0wyjbJG)"><path class="kf91_eqny"/><path class="dxxbc7kcq"/><path class="c-ef0jbrz"/></g><path class="j58qcnbgd"/></g>`,
		"fallback": "kineticons:hot-air-balloon-filled",
	});
}

export default Component;
