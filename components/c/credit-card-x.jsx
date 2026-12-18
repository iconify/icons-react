import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pksn77bfh.css';
import '../../css/e/enkhqobha.css';
import '../../css/e/e-2dyu25m.css';
import '../../css/h/ha031ds1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pksn77bfh"/><path class="enkhqobha"/><path class="e-2dyu25m"/><path class="ha031ds1t"/></g>`,
		"fallback": "kubai-line:credit-card-x",
	});
}

export default Component;
