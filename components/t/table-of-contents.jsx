import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zpqeanbke.css';
import '../../css/m/mhc0t8j4j.css';
import '../../css/v/vasg4w-gm.css';
import '../../css/p/pqg1wob8n.css';
import '../../css/h/hamb4hbpk.css';
import '../../css/y/y1btqbc_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zpqeanbke"/><path class="mhc0t8j4j"/><path class="vasg4w-gm"/><path class="pqg1wob8n"/><path class="hamb4hbpk"/><path class="y1btqbc_r"/></g>`,
		"fallback": "kineticons:table-of-contents",
	});
}

export default Component;
