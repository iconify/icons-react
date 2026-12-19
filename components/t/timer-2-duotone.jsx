import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/u7s2m7bom.css';
import '../../css/h/hlu85ipeu.css';
import '../../css/q/qyntkabje.css';
import '../../css/n/nch2c9o6a.css';
import '../../css/c/c9q7ivbrf.css';
import '../../css/j/jpg7s1afp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="u7s2m7bom"/><path class="hlu85ipeu"/><path class="qyntkabje"/></g><path class="nch2c9o6a"/><path class="c9q7ivbrf"/><path class="jpg7s1afp"/></g>`,
		"fallback": "fmicon:timer-2-duotone",
	});
}

export default Component;
