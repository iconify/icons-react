import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e_pyyrbzz.css';
import '../../css/k/k3se1k3tu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="e_pyyrbzz"/><path class="k3se1k3tu"/></g>`,
		"fallback": "vadivam:door-open",
	});
}

export default Component;
