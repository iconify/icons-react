import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/i3yb0_bpy.css';
import '../../css/k/km5c6270g.css';
import '../../css/q/q0ppxobls.css';
import '../../css/r/rsln5tbyb.css';
import '../../css/o/oie02nb3j.css';
import '../../css/b/biipl9z3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="i3yb0_bpy"/><path class="km5c6270g"/><path class="q0ppxobls"/></g><path class="rsln5tbyb"/><path class="oie02nb3j"/><path class="biipl9z3m"/></g>`,
		"fallback": "fmicon:map-2-duotone",
	});
}

export default Component;
