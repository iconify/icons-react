import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wc-vtepiv.css';
import '../../css/m/m5r77ibgn.css';
import '../../css/h/h97q2qb0d.css';
import '../../css/o/oo-y7iwpm.css';
import '../../css/s/sy7kpcbuo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wc-vtepiv"/><path class="m5r77ibgn wm-s"/><path class="h97q2qb0d wm-s"/><path class="oo-y7iwpm"/><path class="sy7kpcbuo wm-a"/></g>`,
		"fallback": "withicons:image-play-duo",
	});
}

export default Component;
