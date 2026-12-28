import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c6_edfw1p.css';
import '../../css/f/ffx2z-bgu.css';
import '../../css/d/d1tm1-hma.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="c6_edfw1p"/><path transform="translate(-.664 -.664)scale(1.083)" class="ffx2z-bgu"/><path transform="translate(-.664 -.664)scale(1.083)" class="d1tm1-hma"/></g>`,
		"fallback": "kubai-duotone:directions",
	});
}

export default Component;
