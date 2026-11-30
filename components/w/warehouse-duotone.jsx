import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xhudusbgy.css';
import '../../css/w/weuamrbfh.css';
import '../../css/w/wlp3ibbib.css';
import '../../css/t/taxmbub4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xhudusbgy"/><path class="weuamrbfh"/><path class="xhudusbgy"/><path class="wlp3ibbib"/><path class="taxmbub4q"/></g>`,
		"fallback": "kineticons:warehouse-duotone",
	});
}

export default Component;
