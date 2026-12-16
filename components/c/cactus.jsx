import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/ml_93qbyk.css';
import '../../css/e/eqxfxbbsm.css';
import '../../css/k/ktxlbkbon.css';
import '../../css/e/el_mqzk3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="ml_93qbyk wm-shadow"/><path class="eqxfxbbsm wm-shadow"/><path class="ktxlbkbon"/><path class="el_mqzk3m"/></g>`,
		"fallback": "withicons-brutal:cactus",
	});
}

export default Component;
