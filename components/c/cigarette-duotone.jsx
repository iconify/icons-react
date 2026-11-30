import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/b/bqq8mm7dv.css';
import '../../css/n/nvx9_nbky.css';
import '../../css/k/kir5o712t.css';
import '../../css/c/c_egdubri.css';
import '../../css/d/dutuxbc7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="bqq8mm7dv"/><path class="nvx9_nbky"/><path class="kir5o712t"/><path class="c_egdubri"/><path class="dutuxbc7a"/></g>`,
		"fallback": "kineticons:cigarette-duotone",
	});
}

export default Component;
