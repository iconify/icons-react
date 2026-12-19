import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fccv6-yoe.css';
import '../../css/l/lyopfxogq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fccv6-yoe"/><path class="lyopfxogq"/></g>`,
		"fallback": "fmicon:main-component-bulk",
	});
}

export default Component;
