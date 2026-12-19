import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/s/smv_jcc8k.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/j/jkrvnmp_j.css';
import '../../css/f/fvnh76buc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="smv_jcc8k"/></g><path class="g7faa2bnd"/><path class="jkrvnmp_j"/><path class="fvnh76buc"/></g>`,
		"fallback": "fmicon:picture-frame-duotone",
	});
}

export default Component;
