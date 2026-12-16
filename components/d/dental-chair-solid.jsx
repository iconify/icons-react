import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/itmgx4u2t.css';
import '../../css/t/ty3n6gbkl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="itmgx4u2t wm-k"/><path class="ty3n6gbkl wm-a"/></g>`,
		"fallback": "withicons:dental-chair-solid",
	});
}

export default Component;
