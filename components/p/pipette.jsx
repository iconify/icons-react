import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/r/r_3m8gyue.css';
import '../../css/j/je9zxcb0s.css';
import '../../css/s/sb983mblk.css';
import '../../css/u/u5hl7sb2r.css';
import '../../css/m/mkxt1ktfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="r_3m8gyue"/><path class="je9zxcb0s wm-shine"/><path class="sb983mblk wm-k"/><path class="u5hl7sb2r wm-a"/><path class="mkxt1ktfx wm-deco"/></g>`,
		"fallback": "withicons-kawaii:pipette",
	});
}

export default Component;
