import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c9z_yjbmw.css';
import '../../css/p/p2k9g2cin.css';
import '../../css/o/ooy-8ca0d.css';
import '../../css/o/ogsrqqb4f.css';
import '../../css/p/prq37ibek.css';
import '../../css/n/n-1pb5b7n.css';
import '../../css/c/c3a864bjp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c9z_yjbmw"/><path class="p2k9g2cin"/><path class="ooy-8ca0d"/><path class="ogsrqqb4f"/><path class="prq37ibek"/><path class="n-1pb5b7n"/><path class="c3a864bjp"/><path class="p2k9g2cin"/></g>`,
		"fallback": "kineticons:trailer-duotone",
	});
}

export default Component;
