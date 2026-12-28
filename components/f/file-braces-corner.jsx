import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gaqvkfbht.css';
import '../../css/p/p95nl7bmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gaqvkfbht"/><path class="p95nl7bmi"/></g>`,
		"fallback": "vadivam:file-braces-corner",
	});
}

export default Component;
