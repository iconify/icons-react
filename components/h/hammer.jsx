import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hp145ebcg.css';
import '../../css/p/p-96psbve.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="hp145ebcg"/><path transform="translate(-.664 -.664)scale(1.083)" class="p-96psbve"/></g>`,
		"fallback": "kubai-duotone:hammer",
	});
}

export default Component;
