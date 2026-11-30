import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f-2uinjmn.css';
import '../../css/c/c4pewqbnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f-2uinjmn"/><path class="f-2uinjmn"/><path class="c4pewqbnr"/></g>`,
		"fallback": "kineticons:scratch-blocks-duotone",
	});
}

export default Component;
