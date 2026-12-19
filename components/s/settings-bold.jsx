import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/asxa1kb_x.css';
import '../../css/n/nxdw5zbyo.css';
import '../../css/s/s2cxdbbzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="asxa1kb_x"/><path class="nxdw5zbyo"/><path class="s2cxdbbzo"/></g>`,
		"fallback": "fmicon:settings-bold",
	});
}

export default Component;
