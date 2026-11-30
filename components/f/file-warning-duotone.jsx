import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oge_lhbou.css';
import '../../css/f/fxnzc9b-v.css';
import '../../css/k/kyegy4w7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oge_lhbou"/><path class="oge_lhbou"/><path class="fxnzc9b-v"/><path class="kyegy4w7z"/></g>`,
		"fallback": "kineticons:file-warning-duotone",
	});
}

export default Component;
