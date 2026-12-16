import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cb2i62bdb.css';
import '../../css/y/yi5wrw43p.css';
import '../../css/z/zipn8_sob.css';
import '../../css/a/asm9gssit.css';
import '../../css/q/q6rnyyb3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="cb2i62bdb wm-shadow"/><path class="wm-shadow yi5wrw43p"/><path class="zipn8_sob"/><path class="asm9gssit"/><path class="q6rnyyb3a"/></g>`,
		"fallback": "withicons-brutal:bluetooth-connected",
	});
}

export default Component;
