import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k66cqubyt.css';
import '../../css/j/juwa_fbnu.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="k66cqubyt"/><path class="juwa_fbnu"/></g>`,
		"fallback": "kubai-duotone:cloud-check",
	});
}

export default Component;
