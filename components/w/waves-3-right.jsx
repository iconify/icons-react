import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gmq-1gbcw.css';
import '../../css/h/h243_cc_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gmq-1gbcw"/><path class="h243_cc_i"/></g>`,
		"fallback": "tabler:waves-3-right",
	});
}

export default Component;
