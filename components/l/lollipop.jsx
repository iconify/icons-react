import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ocjedsraw.css';
import '../../css/s/swqgwsbeh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ocjedsraw"/><path class="swqgwsbeh"/></g>`,
		"fallback": "vadivam:lollipop",
	});
}

export default Component;
