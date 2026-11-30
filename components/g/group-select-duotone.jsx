import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/g/g80ok4j4w.css';
import '../../css/h/hidttsbzv.css';
import '../../css/n/n7l4mtbvn.css';
import '../../css/x/x9ucdkb3e.css';
import '../../css/c/c7je1wpje.css';
import '../../css/g/g_f083bxb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="g80ok4j4w"/><path class="hidttsbzv"/><path class="n7l4mtbvn"/><path class="x9ucdkb3e"/><path class="c7je1wpje"/><path class="g_f083bxb"/></g>`,
		"fallback": "kineticons:group-select-duotone",
	});
}

export default Component;
