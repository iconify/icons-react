import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ednuef8pg.css';
import '../../css/h/hwzpk5b1g.css';
import '../../css/u/ukkt10b5k.css';
import '../../css/m/mq12fvblu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ednuef8pg"/><path class="hwzpk5b1g"/><path class="ukkt10b5k"/><path class="mq12fvblu"/></g>`,
		"fallback": "fmicon:edit-2-broken",
	});
}

export default Component;
