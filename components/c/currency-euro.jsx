import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c1b9acb6d.css';
import '../../css/a/a0nlfrxva.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c1b9acb6d"/><path class="a0nlfrxva"/></g>`,
		"fallback": "kubai-line:currency-euro",
	});
}

export default Component;
