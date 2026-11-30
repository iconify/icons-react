import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/s/s34nwhb9r.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/u/uj0zmkb-w.css';
import '../../css/a/atcmkbu4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="s34nwhb9r"/><path class="t_l-p1bke"/><path class="uj0zmkb-w"/><path class="atcmkbu4x"/></g>`,
		"fallback": "kineticons:text-pen-duotone",
	});
}

export default Component;
