import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tnkd1mbmj.css';
import '../../css/b/bg2ejdbaq.css';
import '../../css/j/jdjdohvck.css';
import '../../css/t/tmowmdbgw.css';
import '../../css/y/yokj4xb4f.css';
import '../../css/q/qmm-_9ztn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tnkd1mbmj"/><path class="bg2ejdbaq"/><path class="jdjdohvck"/><path class="tmowmdbgw"/><path class="tnkd1mbmj"/><path class="yokj4xb4f"/><path class="qmm-_9ztn"/></g>`,
		"fallback": "kineticons:book-open-text-duotone",
	});
}

export default Component;
