import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d46auhb6a.css';
import '../../css/w/w3dzv5bev.css';
import '../../css/e/ew6244cld.css';
import '../../css/t/t92ibvzyh.css';
import '../../css/v/v2ytwvbgv.css';
import '../../css/e/emcpcmfiw.css';
import '../../css/s/s7vqs6tan.css';
import '../../css/s/sg-x31bdb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d46auhb6a"/><path class="w3dzv5bev"/><path class="ew6244cld"/><path class="t92ibvzyh"/><path class="v2ytwvbgv"/><path class="emcpcmfiw"/><path class="s7vqs6tan"/><path class="sg-x31bdb"/></g>`,
		"fallback": "fmicon:driver-2-outline",
	});
}

export default Component;
