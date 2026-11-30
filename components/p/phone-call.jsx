import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y477-pbbl.css';
import '../../css/e/e98l1i_kf.css';
import '../../css/c/ci7b4-b4i.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="y477-pbbl"/><path transform="translate(-.664 -.664)scale(1.083)" class="e98l1i_kf"/><path transform="translate(-.664 -.664)scale(1.083)" class="ci7b4-b4i"/></g>`,
		"fallback": "kubai-duotone:phone-call",
	});
}

export default Component;
