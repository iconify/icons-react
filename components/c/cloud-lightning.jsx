import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/u/uaqagbtnp.css';
import '../../css/b/bkcru5bge.css';
import '../../css/u/um9glumsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGKDqFse4l" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="uaqagbtnp"/></mask></defs><g mask="url(#SVGKDqFse4l)"><path class="bkcru5bge"/></g><path class="um9glumsc"/></g>`,
		"fallback": "kubai-line:cloud-lightning",
	});
}

export default Component;
