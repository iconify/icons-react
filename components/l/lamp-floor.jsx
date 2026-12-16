import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/djyuddo7p.css';
import '../../css/r/rnq9gvbdo.css';
import '../../css/w/w6zn--n7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="djyuddo7p wm-shadow"/><path class="rnq9gvbdo"/><path class="w6zn--n7r"/></g>`,
		"fallback": "withicons-retro:lamp-floor",
	});
}

export default Component;
