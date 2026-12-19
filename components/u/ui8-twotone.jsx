import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c79r64b3x.css';
import '../../css/a/a3r5lt62a.css';
import '../../css/e/ewydn_b4h.css';
import '../../css/i/i3nro56ck.css';
import '../../css/x/x9vgz1yna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="c79r64b3x"/><path class="a3r5lt62a"/><path class="ewydn_b4h"/><path class="i3nro56ck"/><path class="x9vgz1yna"/></g>`,
		"fallback": "fmicon:ui8-twotone",
	});
}

export default Component;
