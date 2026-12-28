import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htqzcmj0m.css';
import '../../css/a/azmsyo66d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="htqzcmj0m"/><path class="azmsyo66d"/></g>`,
		"fallback": "vadivam:square-arrow-left-exit",
	});
}

export default Component;
