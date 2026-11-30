import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ufigzwndf.css';
import '../../css/e/e2y7clkqz.css';
import '../../css/n/na52ksbna.css';
import '../../css/l/lha4ribbe.css';
import '../../css/c/cm03scg9v.css';
import '../../css/p/papxxvb7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ufigzwndf"/><path class="e2y7clkqz"/><path class="na52ksbna"/><path class="lha4ribbe"/><path class="cm03scg9v"/><path class="papxxvb7r"/></g>`,
		"fallback": "kubai-line:keyboard",
	});
}

export default Component;
