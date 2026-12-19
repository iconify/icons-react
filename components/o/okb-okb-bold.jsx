import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zyhziqbup.css';
import '../../css/y/y1it89bvi.css';
import '../../css/k/k9ortht5z.css';
import '../../css/c/cemd16zhx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zyhziqbup"/><path class="y1it89bvi"/><path class="k9ortht5z"/><path class="cemd16zhx"/></g>`,
		"fallback": "fmicon:okb-okb-bold",
	});
}

export default Component;
