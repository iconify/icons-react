import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hlu85ipeu.css';
import '../../css/q/qyntkabje.css';
import '../../css/f/fu9ww9bwc.css';
import '../../css/c/cz44gmbhw.css';
import '../../css/c/c9q7ivbrf.css';
import '../../css/j/j8sn1oe6w.css';
import '../../css/j/jpg7s1afp.css';
import '../../css/e/eo-p86uin.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hlu85ipeu"/><path class="qyntkabje"/><path class="fu9ww9bwc"/><path class="cz44gmbhw"/></g><path class="c9q7ivbrf"/><path class="j8sn1oe6w"/><path class="jpg7s1afp"/><path class="eo-p86uin"/></g>`,
		"fallback": "fmicon:timer-start-duotone",
	});
}

export default Component;
