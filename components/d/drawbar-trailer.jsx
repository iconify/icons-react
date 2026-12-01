import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zbwfcfi7s.css';
import '../../css/a/auifdtz6f.css';
import '../../css/t/tqt3ijnmo.css';
import '../../css/m/mv96mte6z.css';
import '../../css/z/zt8y0v_3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zbwfcfi7s"/><path class="auifdtz6f"/><path class="tqt3ijnmo"/><path class="mv96mte6z"/><path class="zt8y0v_3c"/></g>`,
		"fallback": "iconaut:drawbar-trailer",
	});
}

export default Component;
