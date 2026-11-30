import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dojiw-p_n.css';
import '../../css/b/bycn94b-g.css';
import '../../css/s/sgz-iohkg.css';
import '../../css/j/jg8sybrjx.css';
import '../../css/e/eofw1bchg.css';
import '../../css/w/w-6uynbsl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dojiw-p_n"/><path class="bycn94b-g"/><path class="sgz-iohkg"/><path class="jg8sybrjx"/><path class="eofw1bchg"/><path class="w-6uynbsl"/></g>`,
		"fallback": "kineticons:helping-hand-duotone",
	});
}

export default Component;
