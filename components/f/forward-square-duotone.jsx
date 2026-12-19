import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g-zm7bcuf.css';
import '../../css/a/ahqjg71nj.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/f/fjj47_vqr.css';
import '../../css/d/dy7t18m9k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g-zm7bcuf"/><path class="ahqjg71nj"/></g><path class="g7faa2bnd"/><path class="fjj47_vqr"/><path class="dy7t18m9k"/></g>`,
		"fallback": "fmicon:forward-square-duotone",
	});
}

export default Component;
