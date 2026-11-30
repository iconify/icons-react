import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/glzxqxbiz.css';
import '../../css/z/zmcka84ha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="glzxqxbiz"/><path class="zmcka84ha"/></g>`,
		"fallback": "kubai-line:delete",
	});
}

export default Component;
