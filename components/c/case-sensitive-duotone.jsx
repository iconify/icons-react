import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/j/j1a2c8bwj.css';
import '../../css/c/ca9u49blc.css';
import '../../css/d/dhjxaem7f.css';
import '../../css/c/cwm6-jb5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="j1a2c8bwj"/><path class="ca9u49blc"/><path class="dhjxaem7f"/><path class="cwm6-jb5h"/></g>`,
		"fallback": "kineticons:case-sensitive-duotone",
	});
}

export default Component;
