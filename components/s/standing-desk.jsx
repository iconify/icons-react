import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oijg4pmgv.css';
import '../../css/s/sla84_bju.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="oijg4pmgv"/><path class="sla84_bju"/></g>`,
		"fallback": "kubai-duotone:standing-desk",
	});
}

export default Component;
