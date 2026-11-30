import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c7gjibb8m.css';
import '../../css/o/o2srv0m8p.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="c7gjibb8m"/><path transform="translate(-.664 -.664)scale(1.083)" class="o2srv0m8p"/></g>`,
		"fallback": "kubai-duotone:pipette",
	});
}

export default Component;
