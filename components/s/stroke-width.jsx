import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rwa6vjbzp.css';
import '../../css/x/x1eka8bll.css';
import '../../css/g/gv5636b4c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="rwa6vjbzp"/><path class="x1eka8bll"/><path class="gv5636b4c"/></g>`,
		"fallback": "kubai-line:stroke-width",
	});
}

export default Component;
