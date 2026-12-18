import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t7pd-kbpt.css';
import '../../css/c/c_pixwbvu.css';
import '../../css/k/kck8o-cci.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t7pd-kbpt"/><path class="c_pixwbvu"/><path class="kck8o-cci"/></g>`,
		"fallback": "kubai-line:kettle",
	});
}

export default Component;
