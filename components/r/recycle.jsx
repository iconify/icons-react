import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a4t7s-cpr.css';
import '../../css/a/axn66gbrw.css';
import '../../css/t/tjohkkb-y.css';
import '../../css/t/tjrc_ub1r.css';
import '../../css/p/pyfp5oixy.css';
import '../../css/v/v3wixe-qb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="a4t7s-cpr"/><path class="axn66gbrw"/><path class="tjohkkb-y"/><path class="tjrc_ub1r"/><path class="pyfp5oixy"/><path class="v3wixe-qb"/></g>`,
		"fallback": "kineticons:recycle",
	});
}

export default Component;
