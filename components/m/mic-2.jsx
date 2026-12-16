import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/nt4-wgbgi.css';
import '../../css/t/tne6zbc7e.css';
import '../../css/t/t2slruiyn.css';
import '../../css/i/i-3uanbqf.css';
import '../../css/d/dtxzbbn2i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="nt4-wgbgi wm-shadow"/><path class="tne6zbc7e"/><path class="t2slruiyn"/><path class="i-3uanbqf"/><path class="dtxzbbn2i"/></g>`,
		"fallback": "withicons-retro:mic-2",
	});
}

export default Component;
