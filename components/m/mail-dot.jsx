import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fvkn-pzdz.css';
import '../../css/d/dao7y_b_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fvkn-pzdz"/><path class="dao7y_b_u"/></g>`,
		"fallback": "vadivam:mail-dot",
	});
}

export default Component;
