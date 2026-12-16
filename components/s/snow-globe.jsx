import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/t0e2pzb5n.css';
import '../../css/b/bzm21z5nk.css';
import '../../css/a/acmd680pi.css';
import '../../css/j/jrx9hib3v.css';
import '../../css/z/z6nwo8_jm.css';
import '../../css/r/rghz0jxrc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="t0e2pzb5n wm-shadow"/><path class="bzm21z5nk wm-shadow"/><path class="acmd680pi"/><path class="jrx9hib3v"/><path class="z6nwo8_jm"/><path class="rghz0jxrc"/></g>`,
		"fallback": "withicons-brutal:snow-globe",
	});
}

export default Component;
