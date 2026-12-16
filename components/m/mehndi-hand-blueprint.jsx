import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/js9266bzu.css';
import '../../css/h/hofcrqz_g.css';
import '../../css/c/c8tsk6bys.css';
import '../../css/w/wxl3a6v4n.css';
import '../../css/x/xx4y8r8xl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="js9266bzu wm-deco"/><path class="hofcrqz_g wm-deco"/><path class="c8tsk6bys wm-k"/><path class="wm-a wxl3a6v4n"/><circle class="wm-a xx4y8r8xl"/></g>`,
		"fallback": "withicons:mehndi-hand-blueprint",
	});
}

export default Component;
