import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/omwyfsb0f.css';
import '../../css/v/vu56z3boz.css';
import '../../css/c/c078ynblu.css';
import '../../css/a/aakfujqtq.css';
import '../../css/o/orz7081vs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="omwyfsb0f"/><path class="vu56z3boz"/><path class="c078ynblu"/><path class="aakfujqtq"/><path class="orz7081vs"/></g>`,
		"fallback": "kubai-line:syringe",
	});
}

export default Component;
