import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qwp-te05t.css';
import '../../css/q/qxjf9343l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qwp-te05t secondary"/><path class="primary qxjf9343l"/></g>`,
		"fallback": "iconaut:table-dictionary-duotone",
	});
}

export default Component;
