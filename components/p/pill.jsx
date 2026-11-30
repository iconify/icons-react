import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/h/hz6o3ndcv.css';
import '../../css/e/e9zt6kbje.css';
import '../../css/v/vz9ob1bwi.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGXhc7ldQh" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="hz6o3ndcv"/></mask></defs><g mask="url(#SVGXhc7ldQh)" transform="translate(-.664 -.664)scale(1.083)"><path class="e9zt6kbje"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="vz9ob1bwi"/></g>`,
		"fallback": "kubai-duotone:pill",
	});
}

export default Component;
