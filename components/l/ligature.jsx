import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o-7tpactt.css';
import '../../css/k/kcea_7bih.css';
import '../../css/o/o9pj5ac9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o-7tpactt"/><path class="kcea_7bih"/><path class="o9pj5ac9c"/></g>`,
		"fallback": "kubai-line:ligature",
	});
}

export default Component;
