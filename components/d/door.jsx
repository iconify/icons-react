import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n2ndx3j5f.css';
import '../../css/b/bcy757njp.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n2ndx3j5f"/><path class="bcy757njp"/></g>`,
		"fallback": "kubai-duotone:door",
	});
}

export default Component;
