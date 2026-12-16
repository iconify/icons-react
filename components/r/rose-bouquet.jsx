import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e7xv6bbbo.css';
import '../../css/k/kjz2k0bsc.css';
import '../../css/p/psp7lvjwd.css';
import '../../css/i/it39ylboh.css';
import '../../css/a/arictxt0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="e7xv6bbbo wm-shadow"/><path class="kjz2k0bsc wm-shadow"/><path class="psp7lvjwd"/><path class="it39ylboh"/><path class="arictxt0n"/></g>`,
		"fallback": "withicons-brutal:rose-bouquet",
	});
}

export default Component;
