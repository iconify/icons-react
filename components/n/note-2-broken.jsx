import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/tyefmdbgl.css';
import '../../css/m/mupbi1png.css';
import '../../css/t/tktelomfr.css';
import '../../css/e/eveygebuw.css';
import '../../css/s/skkby_idl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="tyefmdbgl"/><path class="mupbi1png"/><path class="tktelomfr"/><path class="eveygebuw"/><path class="skkby_idl"/></g>`,
		"fallback": "fmicon:note-2-broken",
	});
}

export default Component;
