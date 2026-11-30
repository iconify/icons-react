import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fgcbtrbrf.css';
import '../../css/s/snx-8hs9g.css';
import '../../css/o/ovumwxi_a.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVG7Af9jdlh" clipPathUnits="userSpaceOnUse"><path class="fgcbtrbrf"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="snx-8hs9g"/><g clip-path="url(#SVG7Af9jdlh)" transform="translate(-.664 -.664)scale(1.083)"><path class="ovumwxi_a"/></g></g>`,
		"fallback": "kubai-duotone:send",
	});
}

export default Component;
