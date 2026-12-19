import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/eqv3cfbbf.css';
import '../../css/q/q01io_0oy.css';
import '../../css/t/tu369ubjk.css';
import '../../css/m/m0ntq5kuc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="eqv3cfbbf"/><path class="q01io_0oy"/></g><path class="tu369ubjk"/><path class="m0ntq5kuc"/></g>`,
		"fallback": "fmicon:document-normal-duotone",
	});
}

export default Component;
