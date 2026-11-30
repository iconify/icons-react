import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nnusl4q2g.css';
import '../../css/a/a-mwrrb_i.css';
import '../../css/a/ar5-eob4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="nnusl4q2g"/><path class="a-mwrrb_i"/><path class="ar5-eob4l"/></g>`,
		"fallback": "kubai-line:locker",
	});
}

export default Component;
