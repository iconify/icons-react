import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h97f3578z.css';
import '../../css/l/lrd4jcc6d.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="h97f3578z"/><path transform="translate(-.664 -.664)scale(1.083)" class="lrd4jcc6d"/></g>`,
		"fallback": "kubai-duotone:chef-hat",
	});
}

export default Component;
