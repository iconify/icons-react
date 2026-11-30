import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l4--8nbuy.css';
import '../../css/n/n2gthkb-p.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="l4--8nbuy"/><path class="n2gthkb-p"/></g>`,
		"fallback": "kubai-duotone:rotate-cw",
	});
}

export default Component;
