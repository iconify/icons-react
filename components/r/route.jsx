import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/uee4f6byn.css';
import '../../css/m/m93ufpblb.css';
import '../../css/n/n9mhfacyt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="uee4f6byn"/><path class="m93ufpblb"/><path class="n9mhfacyt"/></g>`,
		"fallback": "matita:route",
	});
}

export default Component;
