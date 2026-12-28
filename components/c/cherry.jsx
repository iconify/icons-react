import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x59i0hb4h.css';
import '../../css/b/b60-_db-v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x59i0hb4h"/><path class="b60-_db-v"/></g>`,
		"fallback": "vadivam:cherry",
	});
}

export default Component;
