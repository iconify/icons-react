import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/drsri5bvd.css';
import '../../css/l/lram14bbl.css';
import '../../css/m/mii8a7b_n.css';
import '../../css/d/dli33qqtj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="drsri5bvd"/><path class="lram14bbl"/><path class="mii8a7b_n"/><path class="dli33qqtj"/></g>`,
		"fallback": "kineticons:chevrons-down-up-duotone",
	});
}

export default Component;
