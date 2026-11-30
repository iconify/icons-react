import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b97q3omiz.css';
import '../../css/c/c067nqbzb.css';
import '../../css/b/b4e9mtufk.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="b97q3omiz"/><path transform="translate(-.664 -.664)scale(1.083)" class="c067nqbzb"/><path transform="translate(-.664 -.664)scale(1.083)" class="b4e9mtufk"/></g>`,
		"fallback": "kubai-duotone:scan-face",
	});
}

export default Component;
