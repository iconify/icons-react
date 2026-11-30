import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/y/y2idi4w0i.css';
import '../../css/n/ntw803jox.css';
import '../../css/p/psehtwzcm.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGMKgMqbAM" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="y2idi4w0i"/></mask></defs><g mask="url(#SVGMKgMqbAM)" transform="translate(-.664 -.664)scale(1.083)"><path class="ntw803jox"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="psehtwzcm"/></g>`,
		"fallback": "kubai-duotone:square-pen",
	});
}

export default Component;
