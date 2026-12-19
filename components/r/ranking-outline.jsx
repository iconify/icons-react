import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hgiz5xbev.css';
import '../../css/v/visxs46lk.css';
import '../../css/v/vj60bhlls.css';
import '../../css/w/wp1wb4bqa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hgiz5xbev"/><path class="visxs46lk"/><path class="vj60bhlls"/><path class="wp1wb4bqa"/></g>`,
		"fallback": "fmicon:ranking-outline",
	});
}

export default Component;
