import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/cyxknyzkc.css';
import '../../css/j/jpc50--6g.css';
import '../../css/c/c8o24jl7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="cyxknyzkc"/><path class="jpc50--6g"/></g><path class="c8o24jl7w"/></g>`,
		"fallback": "fmicon:tag-right-duotone",
	});
}

export default Component;
