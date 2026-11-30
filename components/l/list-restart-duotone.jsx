import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ctlqqabod.css';
import '../../css/k/k98qkxbyt.css';
import '../../css/h/hj6reab0o.css';
import '../../css/p/pt7_d6bnd.css';
import '../../css/h/h6aaxol1r.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/g/gql82hbgi.css';
import '../../css/o/oiwshuc6i.css';
import '../../css/k/ks0g4uxvb.css';
import '../../css/f/fntzryfta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ctlqqabod"/><path class="k98qkxbyt"/><path class="hj6reab0o"/><path class="pt7_d6bnd"/><path class="h6aaxol1r"/><path class="t_l-p1bke"/><path class="gql82hbgi"/><path class="oiwshuc6i"/><path class="ks0g4uxvb"/><path class="fntzryfta"/></g>`,
		"fallback": "kineticons:list-restart-duotone",
	});
}

export default Component;
