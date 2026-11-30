import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c43wqzboz.css';
import '../../css/y/ytpgbmgat.css';
import '../../css/p/p0w_3-bvb.css';
import '../../css/c/c3147o8ct.css';
import '../../css/l/l1-42qb3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c43wqzboz"/><path class="ytpgbmgat"/><path class="p0w_3-bvb"/><path class="c3147o8ct"/><path class="l1-42qb3x"/></g>`,
		"fallback": "kineticons:mars-stroke-filled",
	});
}

export default Component;
