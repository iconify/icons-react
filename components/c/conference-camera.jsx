import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/dpjrkof2u.css';
import '../../css/e/e1f00hbjo.css';
import '../../css/p/psjtswb8e.css';
import '../../css/t/td70hkvla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="dpjrkof2u"/><path class="e1f00hbjo"/><path class="psjtswb8e"/><path class="td70hkvla"/></g>`,
		"fallback": "kubai-line:conference-camera",
	});
}

export default Component;
