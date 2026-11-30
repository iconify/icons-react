import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t7bva0bqi.css';
import '../../css/z/ziytgzz7w.css';
import '../../css/y/y7j4ftb2j.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="t7bva0bqi"/><path class="ziytgzz7w"/><path class="y7j4ftb2j"/></g>`,
		"fallback": "kubai-duotone:flower-tulip",
	});
}

export default Component;
