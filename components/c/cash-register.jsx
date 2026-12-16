import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/dp046eolj.css';
import '../../css/s/sg8-j_0er.css';
import '../../css/a/a_ieo5qfj.css';
import '../../css/s/s7wgc_2cg.css';
import '../../css/l/labqd8w7i.css';
import '../../css/l/lz_tpi4cu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="dp046eolj wm-shadow"/><path class="sg8-j_0er wm-shadow"/><path class="a_ieo5qfj"/><path class="s7wgc_2cg"/><path class="labqd8w7i"/><path class="lz_tpi4cu"/></g>`,
		"fallback": "withicons-brutal:cash-register",
	});
}

export default Component;
