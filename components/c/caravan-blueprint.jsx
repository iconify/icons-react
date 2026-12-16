import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/lj2qkgfps.css';
import '../../css/h/hlyqy5b0e.css';
import '../../css/v/vs6a_abkg.css';
import '../../css/i/iff3kgz5n.css';
import '../../css/v/vg-j3jb8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="lj2qkgfps wm-deco"/><path class="hlyqy5b0e wm-deco"/><path class="vs6a_abkg wm-deco"/><path class="iff3kgz5n wm-k"/><path class="vg-j3jb8d wm-a"/></g>`,
		"fallback": "withicons:caravan-blueprint",
	});
}

export default Component;
