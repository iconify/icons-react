import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sq7n59tsa.css';
import '../../css/s/sg2fo4aym.css';
import '../../css/f/fb1iv3-mz.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/d/d7myxcb0o.css';
import '../../css/g/gpvzg1blk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sq7n59tsa"/><path class="sg2fo4aym"/><path class="fb1iv3-mz"/><path class="sxs-rfblv"/><path class="d7myxcb0o"/><path class="gpvzg1blk"/></g>`,
		"fallback": "kineticons:mouth-off-duotone",
	});
}

export default Component;
