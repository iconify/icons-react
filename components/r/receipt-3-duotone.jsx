import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/u1j1robpz.css';
import '../../css/r/rgmmx9b8y.css';
import '../../css/t/tkosc909l.css';
import '../../css/m/m85lygbha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="u1j1robpz"/><path class="rgmmx9b8y"/></g><path class="tkosc909l"/><path class="m85lygbha"/></g>`,
		"fallback": "fmicon:receipt-3-duotone",
	});
}

export default Component;
