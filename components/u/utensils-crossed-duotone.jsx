import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lg6hjhbim.css';
import '../../css/g/glh7h7bbr.css';
import '../../css/e/e5mbz7bst.css';
import '../../css/a/aai4cybhh.css';
import '../../css/q/q_amueb4c.css';
import '../../css/x/xla_on4cz.css';
import '../../css/c/cxo3dxbic.css';
import '../../css/s/s_o1vuatk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lg6hjhbim"/><path class="glh7h7bbr"/><path class="e5mbz7bst"/><path class="aai4cybhh"/><path class="q_amueb4c"/><path class="xla_on4cz"/><path class="cxo3dxbic"/><path class="s_o1vuatk"/></g>`,
		"fallback": "kineticons:utensils-crossed-duotone",
	});
}

export default Component;
