import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/f/f-yj0cbie.css';
import '../../css/c/c6to3bbvy.css';
import '../../css/q/qf7fgeb5k.css';
import '../../css/u/uod_dlbaw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="f-yj0cbie wm-deco"/><path class="c6to3bbvy wm-deco"/><path class="qf7fgeb5k wm-a"/><path class="uod_dlbaw wm-k"/></g>`,
		"fallback": "withicons:pinata-blueprint",
	});
}

export default Component;
