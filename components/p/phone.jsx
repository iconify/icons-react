import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/u72mgjbkd.css';
import '../../css/m/m-35axf8y.css';
import '../../css/y/y477-pbbl.css';
import '../../css/n/n0s5s_-ht.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGHxCOLbCc" clipPathUnits="userSpaceOnUse"><path class="u72mgjbkd"/></clipPath><clipPath id="SVGH0B4ichs" clipPathUnits="userSpaceOnUse"><path class="m-35axf8y"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="y477-pbbl"/><g clip-path="url(#SVGHxCOLbCc)" transform="translate(-.664 -.664)scale(1.083)"><path class="n0s5s_-ht"/></g><g clip-path="url(#SVGH0B4ichs)" transform="translate(-.664 -.664)scale(1.083)"><path class="n0s5s_-ht"/></g></g>`,
		"fallback": "kubai-duotone:phone",
	});
}

export default Component;
