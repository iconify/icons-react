import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rxp5ldmjg.css';
import '../../css/w/wc_6oybte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rxp5ldmjg"/><path class="wc_6oybte"/></g>`,
		"fallback": "vadivam:copy-minus",
	});
}

export default Component;
