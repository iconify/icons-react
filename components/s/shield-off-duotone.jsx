import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/c/c9k9amb7n.css';
import '../../css/l/l8lkb5b2g.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/l/lgoprtc4n.css';
import '../../css/j/jlhqlxbcs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s8-s61bjk"/><path class="c9k9amb7n"/><path class="l8lkb5b2g"/><path class="sxs-rfblv"/><path class="lgoprtc4n"/><path class="jlhqlxbcs"/></g>`,
		"fallback": "kineticons:shield-off-duotone",
	});
}

export default Component;
