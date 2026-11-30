import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ic_d6wbru.css';
import '../../css/o/o68ijx-pm.css';
import '../../css/r/rl46tttmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ic_d6wbru"/><path class="o68ijx-pm"/><path class="rl46tttmu"/></g>`,
		"fallback": "kubai-line:currency-pound",
	});
}

export default Component;
