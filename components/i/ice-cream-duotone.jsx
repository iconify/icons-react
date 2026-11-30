import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/awvebgb0f.css';
import '../../css/j/jpskoo7eo.css';
import '../../css/s/s6y21y24a.css';
import '../../css/u/un9sg_b3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="awvebgb0f"/><path class="jpskoo7eo"/><path class="s6y21y24a"/><path class="un9sg_b3v"/></g>`,
		"fallback": "kineticons:ice-cream-duotone",
	});
}

export default Component;
