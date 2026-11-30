import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lrun2fb7z.css';
import '../../css/e/el0adrk2r.css';
import '../../css/p/pzd7bbsli.css';
import '../../css/x/xzathbbic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lrun2fb7z"/><path class="el0adrk2r"/><path class="pzd7bbsli"/><path class="xzathbbic"/></g>`,
		"fallback": "kineticons:search-duotone",
	});
}

export default Component;
