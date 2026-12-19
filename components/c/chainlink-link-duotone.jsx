import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f0c4sdb6b.css';
import '../../css/h/hnqvydbpk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="f0c4sdb6b"/><path class="hnqvydbpk"/></g>`,
		"fallback": "fmicon:chainlink-link-duotone",
	});
}

export default Component;
