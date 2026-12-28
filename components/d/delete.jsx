import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/su_w318dk.css';
import '../../css/q/q3nmwhc3z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="su_w318dk"/><path class="q3nmwhc3z"/></g>`,
		"fallback": "kubai-line:delete",
	});
}

export default Component;
