import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dqkskjbrf.css';
import '../../css/a/ayaszzbbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dqkskjbrf"/><path class="ayaszzbbi"/></g>`,
		"fallback": "vadivam:folder-users",
	});
}

export default Component;
