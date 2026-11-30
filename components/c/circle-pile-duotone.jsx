import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/s/s2r-2tlnx.css';
import '../../css/l/l2xogla2k.css';
import '../../css/f/fpv7y5b4w.css';
import '../../css/d/dq6xx6blx.css';
import '../../css/d/d924_gv1g.css';
import '../../css/p/puq9kbcal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="s2r-2tlnx"/><path class="l2xogla2k"/><path class="fpv7y5b4w"/><path class="dq6xx6blx"/><path class="d924_gv1g"/><path class="puq9kbcal"/></g>`,
		"fallback": "kineticons:circle-pile-duotone",
	});
}

export default Component;
