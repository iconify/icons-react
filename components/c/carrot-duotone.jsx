import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/d/dyt14buvg.css';
import '../../css/z/zg2e1xbxo.css';
import '../../css/c/cstsd9agb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="dyt14buvg"/><path class="zg2e1xbxo"/><path class="cstsd9agb"/></g>`,
		"fallback": "kineticons:carrot-duotone",
	});
}

export default Component;
