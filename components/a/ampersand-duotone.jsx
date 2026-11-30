import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pdrcwia4n.css';
import '../../css/b/bryyy1dlj.css';
import '../../css/w/wrfjs43gu.css';
import '../../css/v/vchotnr3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pdrcwia4n"/><path class="bryyy1dlj"/><path class="wrfjs43gu"/><path class="vchotnr3m"/></g>`,
		"fallback": "kineticons:ampersand-duotone",
	});
}

export default Component;
