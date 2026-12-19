import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/r4essl74e.css';
import '../../css/h/hxluxzbgz.css';
import '../../css/l/l0n2uzrbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="r4essl74e"/><path class="hxluxzbgz"/></g><path class="l0n2uzrbv"/></g>`,
		"fallback": "fmicon:airplane-duotone",
	});
}

export default Component;
