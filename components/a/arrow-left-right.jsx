import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/i/i_8e56hoc.css';
import '../../css/a/a23dirbnu.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="i_8e56hoc"/><path class="a23dirbnu"/></g>`,
		"fallback": "kubai-duotone:arrow-left-right",
	});
}

export default Component;
