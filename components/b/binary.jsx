import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/q/q81-peb3x.css';
import '../../css/u/uv55ilbox.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="vz90_0bsl"/><path transform="translate(-.664 -.664)scale(1.083)" class="q81-peb3x"/><path transform="translate(-.664 -.664)scale(1.083)" class="uv55ilbox"/></g>`,
		"fallback": "kubai-duotone:binary",
	});
}

export default Component;
