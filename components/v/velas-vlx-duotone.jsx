import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qrmtmtalq.css';
import '../../css/c/cpzw0zpaw.css';
import '../../css/g/gf09tub8j.css';
import '../../css/y/y0qlbub5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qrmtmtalq"/><path class="cpzw0zpaw"/></g><path class="gf09tub8j"/><path class="y0qlbub5h"/></g>`,
		"fallback": "fmicon:velas-vlx-duotone",
	});
}

export default Component;
