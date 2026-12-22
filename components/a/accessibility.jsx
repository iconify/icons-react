import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fxyn1lntg.css';
import '../../css/x/x-0vipp-q.css';
import '../../css/f/fsatx-pgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fxyn1lntg"/><path class="x-0vipp-q"/><path class="fsatx-pgg"/></g>`,
		"fallback": "kubai-line:accessibility",
	});
}

export default Component;
