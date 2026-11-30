import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/ghlryvb3p.css';
import '../../css/d/duzqd2l4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ghlryvb3p"/><path class="duzqd2l4s"/><path class="ghlryvb3p"/></g>`,
		"fallback": "kineticons:copy-duotone",
	});
}

export default Component;
