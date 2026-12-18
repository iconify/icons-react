import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dryjhjiio.css';
import '../../css/u/um2lfrbqa.css';
import '../../css/u/u1phqdvzz.css';
import '../../css/a/a610fvdyl.css';
import '../../css/e/eia2e5b7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dryjhjiio"/><path class="um2lfrbqa"/><path class="u1phqdvzz"/><circle class="a610fvdyl"/><circle class="eia2e5b7h"/><line x1="13" x2="16.5" y1="18" y2="18"/></g>`,
		"fallback": "nodo:salute",
	});
}

export default Component;
