import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g5rum20rz.css';
import '../../css/m/mr790ebja.css';
import '../../css/u/u6cs0ub1v.css';
import '../../css/e/eorl81baq.css';
import '../../css/u/uon6qvgnb.css';
import '../../css/r/r73pyyblg.css';
import '../../css/j/jb4ve5bfx.css';
import '../../css/z/z6ovbcf7s.css';
import '../../css/o/ophx7tuyi.css';
import '../../css/d/d2gpzsh-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g5rum20rz"/><path class="mr790ebja"/><path class="u6cs0ub1v"/><path class="eorl81baq"/><path class="uon6qvgnb"/><path class="r73pyyblg"/><path class="jb4ve5bfx"/><path class="z6ovbcf7s"/><path class="ophx7tuyi"/><path class="d2gpzsh-s"/></g>`,
		"fallback": "kineticons:text-input-duotone",
	});
}

export default Component;
