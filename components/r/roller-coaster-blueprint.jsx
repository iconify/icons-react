import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/s/sx2o51k2m.css';
import '../../css/d/dt-dc1j3v.css';
import '../../css/t/t76fdncyf.css';
import '../../css/e/eukjh6xip.css';
import '../../css/r/r6eeb6rfe.css';
import '../../css/k/k4rbh6bty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="sx2o51k2m wm-deco"/><path class="dt-dc1j3v wm-deco"/><path class="t76fdncyf wm-k"/><circle class="eukjh6xip wm-k"/><path class="r6eeb6rfe wm-k"/><path class="k4rbh6bty wm-s"/></g>`,
		"fallback": "withicons:roller-coaster-blueprint",
	});
}

export default Component;
