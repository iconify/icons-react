import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jxpaydbjo.css';
import '../../css/j/jezfrrbza.css';
import '../../css/y/ymybsbzgr.css';
import '../../css/m/mfy2thq2m.css';
import '../../css/w/wkrmv8e4g.css';
import '../../css/y/yfa0bnrgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="jxpaydbjo wm-shadow"/><path class="jezfrrbza"/><path class="ymybsbzgr"/><path class="mfy2thq2m"/><path class="wkrmv8e4g"/><path class="yfa0bnrgw"/></g>`,
		"fallback": "withicons-retro:boxing-glove",
	});
}

export default Component;
