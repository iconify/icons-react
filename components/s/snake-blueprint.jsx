import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/m/mpgrsdwrf.css';
import '../../css/d/dk4za7bzt.css';
import '../../css/o/oxggt7oir.css';
import '../../css/l/lcrgg-zfg.css';
import '../../css/w/w8d1rjbdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="mpgrsdwrf wm-deco"/><path class="dk4za7bzt wm-deco"/><path class="oxggt7oir wm-k"/><circle class="lcrgg-zfg"/><path class="w8d1rjbdz wm-a"/></g>`,
		"fallback": "withicons:snake-blueprint",
	});
}

export default Component;
