import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e9qog9uut.css';
import '../../css/k/k4m560w5h.css';
import '../../css/c/c2gsislmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="e9qog9uut"/><path class="k4m560w5h"/><path class="c2gsislmj"/></g>`,
		"fallback": "kubai-line:ev-charger-check",
	});
}

export default Component;
