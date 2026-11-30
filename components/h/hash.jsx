import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/d/d1jjz1bko.css';
import '../../css/o/o7ug1xblf.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="d1jjz1bko"/><path class="o7ug1xblf"/></g>`,
		"fallback": "kubai-duotone:hash",
	});
}

export default Component;
