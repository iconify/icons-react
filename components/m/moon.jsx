import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gv-nx694s.css';
import '../../css/h/h2u76xsow.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="gv-nx694s"/><path class="h2u76xsow"/></g>`,
		"fallback": "kubai-duotone:moon",
	});
}

export default Component;
