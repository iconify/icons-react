import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/h/h1-1gx7xm.css';
import '../../css/o/od8-c_bml.css';
import '../../css/q/ql6jtmb0f.css';
import '../../css/e/eohqxo0mr.css';
import '../../css/d/d0t4qbbfc.css';
import '../../css/e/e_kosrbfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="h1-1gx7xm wm-deco"/><path class="od8-c_bml wm-deco"/><path class="ql6jtmb0f wm-k"/><path class="eohqxo0mr wm-a"/><path class="d0t4qbbfc wm-k"/><path class="e_kosrbfx wm-a"/></g>`,
		"fallback": "withicons:a-arrow-down-blueprint",
	});
}

export default Component;
