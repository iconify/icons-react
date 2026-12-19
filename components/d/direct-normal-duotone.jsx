import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/f/fqfo3z1lb.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/j/j12jqba5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="fqfo3z1lb"/></g><path class="g7faa2bnd"/><path class="j12jqba5b"/></g>`,
		"fallback": "fmicon:direct-normal-duotone",
	});
}

export default Component;
