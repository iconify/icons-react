import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/trmq65bbv.css';
import '../../css/i/iydtki49p.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="trmq65bbv"/><path class="iydtki49p"/></g>`,
		"fallback": "kubai-duotone:battery-charging",
	});
}

export default Component;
