import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/j1i-twxii.css';
import '../../css/f/fkyogq_hp.css';
import '../../css/q/qor3-3yfv.css';
import '../../css/f/finqymbdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="j1i-twxii"/><path class="fkyogq_hp"/><path class="qor3-3yfv"/><path class="finqymbdi"/></g>`,
		"fallback": "fmicon:blogger",
	});
}

export default Component;
