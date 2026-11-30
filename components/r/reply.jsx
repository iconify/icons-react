import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/ofhv-rfpo.css';
import '../../css/x/xqen21bkz.css';
import '../../css/g/gvqmbcc4n.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ofhv-rfpo"/><path class="xqen21bkz"/><path class="gvqmbcc4n"/></g>`,
		"fallback": "kubai-duotone:reply",
	});
}

export default Component;
