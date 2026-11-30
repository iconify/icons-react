import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t0llx2bqx.css';
import '../../css/g/gwi8ygbbn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="t0llx2bqx"/><path class="gwi8ygbbn"/></g>`,
		"fallback": "kubai-duotone:rotate-ccw",
	});
}

export default Component;
