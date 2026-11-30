import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/v/vx984ygoq.css';
import '../../css/n/n2d84wbej.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="vx984ygoq"/><path class="n2d84wbej"/></g>`,
		"fallback": "kubai-duotone:clock",
	});
}

export default Component;
