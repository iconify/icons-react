import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/e/egvb6jb3y.css';
import '../../css/p/p3xnkgb9d.css';
import '../../css/d/d89vx_o7x.css';
import '../../css/j/jtpbm-b4e.css';
import '../../css/s/sbnzdzbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="egvb6jb3y"/><path class="p3xnkgb9d wm-shine"/><path class="d89vx_o7x wm-k"/><path class="jtpbm-b4e wm-a"/><path class="sbnzdzbbh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:sun-snow",
	});
}

export default Component;
