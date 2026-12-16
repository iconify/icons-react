import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/y/ybis5fb1d.css';
import '../../css/y/yvgjoccfd.css';
import '../../css/i/ivanj4iym.css';
import '../../css/w/wn2fgivoj.css';
import '../../css/e/e1kcfac7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ybis5fb1d"/><path class="wm-shine yvgjoccfd"/><path class="ivanj4iym wm-k"/><path class="wm-a wn2fgivoj"/><path class="e1kcfac7v wm-s"/></g>`,
		"fallback": "withicons-kawaii:database-backup",
	});
}

export default Component;
