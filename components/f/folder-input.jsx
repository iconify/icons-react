import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/d/dlb9avk4m.css';
import '../../css/r/rjku1yl4w.css';
import '../../css/b/bpvt3ybpq.css';
import '../../css/y/y0n24ef8j.css';
import '../../css/l/lyxc85bfg.css';
import '../../css/s/sty7l8b3z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="dlb9avk4m wm-shadow"/><path class="rjku1yl4w"/><path class="bpvt3ybpq"/><path class="y0n24ef8j"/><path class="lyxc85bfg wm-shine"/><path class="sty7l8b3z wm-deco"/></g>`,
		"fallback": "withicons-sticker:folder-input",
	});
}

export default Component;
