import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/q6aucdx9g.css';
import '../../css/p/psr80cc3b.css';
import '../../css/d/d_ei6sb0e.css';
import '../../css/x/xc66gvbie.css';
import '../../css/q/qr99lzb6c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="q6aucdx9g wm-shadow"/><path class="psr80cc3b"/><path class="d_ei6sb0e"/><path class="xc66gvbie"/><path class="qr99lzb6c"/></g>`,
		"fallback": "withicons-retro:coffin",
	});
}

export default Component;
