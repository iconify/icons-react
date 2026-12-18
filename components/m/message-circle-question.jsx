import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/ozsbdubux.css';
import '../../css/d/dveg8dbkg.css';
import '../../css/g/gd0uzlndg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ozsbdubux"/><path class="dveg8dbkg"/><path class="gd0uzlndg"/></g>`,
		"fallback": "kubai-line:message-circle-question",
	});
}

export default Component;
