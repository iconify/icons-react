import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rkphr784r.css';
import '../../css/p/prd4y7vdr.css';
import '../../css/l/lbz2yq5no.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rkphr784r"/><path class="prd4y7vdr"/><path class="lbz2yq5no"/></g>`,
		"fallback": "kineticons:arrow-big-right-dash-filled",
	});
}

export default Component;
