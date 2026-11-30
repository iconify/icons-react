import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xvp0-sbkg.css';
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
		"content": `<g class="dt0cm9dhy"><path class="xvp0-sbkg"/><path class="ghlryvb3p"/><path class="duzqd2l4s"/></g>`,
		"fallback": "kineticons:copy-filled",
	});
}

export default Component;
