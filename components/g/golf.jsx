import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/c55_vx1uo.css';
import '../../css/w/w5k0wpbyq.css';
import '../../css/c/c6mbepyja.css';
import '../../css/p/pgpowbb0d.css';
import '../../css/i/ip0euxbiv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="c55_vx1uo wm-shadow"/><path class="w5k0wpbyq wm-shadow"/><path class="c6mbepyja"/><path class="pgpowbb0d"/><path class="ip0euxbiv"/></g>`,
		"fallback": "withicons-brutal:golf",
	});
}

export default Component;
