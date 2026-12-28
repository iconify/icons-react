import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/ofhv-rfpo.css';
import '../../css/b/buas0db-o.css';
import '../../css/m/mlgnq6dvt.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ofhv-rfpo"/><path class="buas0db-o"/><path class="mlgnq6dvt"/></g>`,
		"fallback": "kubai-duotone:reply",
	});
}

export default Component;
