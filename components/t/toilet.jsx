import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ez6bgub0a.css';
import '../../css/o/ortt7zbyg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="ez6bgub0a"/><path transform="translate(-.664 -.664)scale(1.083)" class="ortt7zbyg"/></g>`,
		"fallback": "kubai-duotone:toilet",
	});
}

export default Component;
