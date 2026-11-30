import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uqzgrzbdo.css';
import '../../css/t/tbtt7zb0b.css';
import '../../css/z/zvwj1nbbq.css';
import '../../css/t/tc1s6db7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uqzgrzbdo"/><path class="tbtt7zb0b"/><path class="zvwj1nbbq"/><path class="tc1s6db7i"/></g>`,
		"fallback": "kubai-line:align-right",
	});
}

export default Component;
