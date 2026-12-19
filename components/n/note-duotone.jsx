import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/m2q5b8bds.css';
import '../../css/r/ry34b0v8g.css';
import '../../css/t/tt0533l3o.css';
import '../../css/o/olkexrbtz.css';
import '../../css/m/m31wgb3tt.css';
import '../../css/u/uy8yj7b_r.css';
import '../../css/h/ho20sntut.css';
import '../../css/h/hwybkqb6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="m2q5b8bds"/><path class="ry34b0v8g"/><path class="tt0533l3o"/><path class="olkexrbtz"/></g><path class="m31wgb3tt"/><path class="uy8yj7b_r"/><path class="ho20sntut"/><path class="hwybkqb6y"/></g>`,
		"fallback": "fmicon:note-duotone",
	});
}

export default Component;
