import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/tyefmdbgl.css';
import '../../css/m/mupbi1png.css';
import '../../css/v/v_4g-34oy.css';
import '../../css/t/tuceyzbez.css';
import '../../css/m/mnad-m61t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="tyefmdbgl"/><path class="mupbi1png"/><path class="v_4g-34oy"/><path class="tuceyzbez"/><path class="mnad-m61t"/></g>`,
		"fallback": "fmicon:note-text-broken",
	});
}

export default Component;
