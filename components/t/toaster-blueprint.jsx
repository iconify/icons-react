import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/t7_hsoqpk.css';
import '../../css/i/i8dbfseaz.css';
import '../../css/q/qmauy_88m.css';
import '../../css/l/l9osf7bkp.css';
import '../../css/b/berq50b4u.css';
import '../../css/r/r1ci51bse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="t7_hsoqpk wm-deco"/><path class="i8dbfseaz wm-deco"/><path class="qmauy_88m wm-deco"/><path class="l9osf7bkp wm-k"/><path class="berq50b4u wm-a"/><path class="r1ci51bse wm-s"/></g>`,
		"fallback": "withicons:toaster-blueprint",
	});
}

export default Component;
