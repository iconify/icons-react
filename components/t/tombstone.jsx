import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zr1zsr_2p.css';
import '../../css/e/eeonhfb3p.css';
import '../../css/p/pk3bx89ab.css';
import '../../css/r/rkqck7bif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow zr1zsr_2p"/><path class="eeonhfb3p wm-shadow"/><path class="pk3bx89ab"/><path class="rkqck7bif"/></g>`,
		"fallback": "withicons-brutal:tombstone",
	});
}

export default Component;
