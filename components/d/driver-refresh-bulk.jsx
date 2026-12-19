import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zoognkxma.css';
import '../../css/r/rur49me9m.css';
import '../../css/d/d46auhb6a.css';
import '../../css/w/w3dzv5bev.css';
import '../../css/t/t92ibvzyh.css';
import '../../css/e/emcpcmfiw.css';
import '../../css/l/lplhzycss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zoognkxma"/><path class="rur49me9m"/><path class="d46auhb6a"/><path class="w3dzv5bev"/><path class="t92ibvzyh"/><path class="emcpcmfiw"/><path class="lplhzycss"/></g>`,
		"fallback": "fmicon:driver-refresh-bulk",
	});
}

export default Component;
