import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/r/r9jwlnbrg.css';
import '../../css/q/q98uhe0dd.css';
import '../../css/w/w-m1o5btv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sul8xtbfm"/><path class="r9jwlnbrg"/><path class="q98uhe0dd"/><path class="w-m1o5btv"/></g>`,
		"fallback": "biskit:percent-square",
	});
}

export default Component;
