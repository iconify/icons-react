import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fxyn1lntg.css';
import '../../css/l/lld5qjb0z.css';
import '../../css/b/b8tg5bcmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fxyn1lntg"/><path class="lld5qjb0z"/><path class="b8tg5bcmt"/></g>`,
		"fallback": "kubai-line:circle-help",
	});
}

export default Component;
