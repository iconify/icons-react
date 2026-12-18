import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tis7lreot.css';
import '../../css/f/fkyxvmoeb.css';
import '../../css/q/qsxh23bnn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tis7lreot"/><path class="fkyxvmoeb"/><path class="qsxh23bnn"/></g>`,
		"fallback": "kubai-line:helicopter",
	});
}

export default Component;
