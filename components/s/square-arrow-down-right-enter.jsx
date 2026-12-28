import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o3_36zbwy.css';
import '../../css/d/d6m1z6xup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o3_36zbwy"/><path class="d6m1z6xup"/></g>`,
		"fallback": "vadivam:square-arrow-down-right-enter",
	});
}

export default Component;
