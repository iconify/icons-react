import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/x/x58j7vblb.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/v/v8lxsdbpl.css';
import '../../css/g/gs49debre.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="x58j7vblb"/></g><path class="g7faa2bnd"/><path class="v8lxsdbpl"/><path class="gs49debre"/></g>`,
		"fallback": "fmicon:text-block-duotone",
	});
}

export default Component;
