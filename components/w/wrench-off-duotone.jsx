import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/noxytzbrs.css';
import '../../css/i/io8efmb-g.css';
import '../../css/b/bl4iadb0w.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="noxytzbrs"/><path class="io8efmb-g"/><path class="bl4iadb0w"/><path class="sxs-rfblv"/></g>`,
		"fallback": "kineticons:wrench-off-duotone",
	});
}

export default Component;
