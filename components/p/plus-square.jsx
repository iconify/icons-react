import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/v/vpxqesc6t.css';
import '../../css/u/u8kb5xzyj.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="vz90_0bsl"/><path transform="translate(-.664 -.664)scale(1.083)" class="vpxqesc6t"/><path transform="translate(-.664 -.664)scale(1.083)" class="u8kb5xzyj"/></g>`,
		"fallback": "kubai-duotone:plus-square",
	});
}

export default Component;
