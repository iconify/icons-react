import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/c1ro1u5df.css';
import '../../css/f/fe_hi148l.css';
import '../../css/n/n54_g37gy.css';
import '../../css/q/qo6t2np7w.css';
import '../../css/a/ax0y5yb0y.css';
import '../../css/o/o4n3lsb5m.css';
import '../../css/g/gixp1pb0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGhhpafUsb" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="c1ro1u5df"/><path class="fe_hi148l"/></mask><g mask="url(#SVGhhpafUsb)"><path class="n54_g37gy"/><path class="qo6t2np7w"/><path class="ax0y5yb0y"/></g><path class="o4n3lsb5m"/><path class="gixp1pb0g"/></g>`,
		"fallback": "kineticons:chess-filled",
	});
}

export default Component;
