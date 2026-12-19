import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kqa4nvb3l.css';
import '../../css/a/ajqyr5bfr.css';
import '../../css/e/eqb3ucbll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kqa4nvb3l"/><path class="ajqyr5bfr"/></g><path class="eqb3ucbll"/></g>`,
		"fallback": "fmicon:refresh-2-duotone",
	});
}

export default Component;
