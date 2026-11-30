import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e-toz1bsi.css';
import '../../css/o/okp7pp4nk.css';
import '../../css/v/v3pi8klin.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e-toz1bsi"/><path class="okp7pp4nk"/><path class="v3pi8klin"/></g>`,
		"fallback": "kineticons:star-minus-duotone",
	});
}

export default Component;
