import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lst94q9qb.css';
import '../../css/j/jlikmjb9y.css';
import '../../css/m/ml7ptzxzz.css';
import '../../css/y/y47m6hzli.css';
import '../../css/w/wivjsgdvp.css';
import '../../css/e/e2em9acfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lst94q9qb"/><path class="jlikmjb9y"/><path class="ml7ptzxzz"/></g><path class="y47m6hzli"/><path class="wivjsgdvp"/><path class="e2em9acfw"/></g>`,
		"fallback": "fmicon:align-top-duotone",
	});
}

export default Component;
