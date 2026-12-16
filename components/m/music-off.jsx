import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/ns7msse1e.css';
import '../../css/g/gld13ib1j.css';
import '../../css/d/d4a9jtbqa.css';
import '../../css/v/v0eyaibau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ns7msse1e wm-shadow"/><path class="gld13ib1j"/><path class="d4a9jtbqa"/><path class="v0eyaibau wm-s"/></g>`,
		"fallback": "withicons-retro:music-off",
	});
}

export default Component;
