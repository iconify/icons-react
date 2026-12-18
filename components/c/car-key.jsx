import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f4z82d-xr.css';
import '../../css/v/v3xl5nbvt.css';
import '../../css/b/b95-vuh0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="f4z82d-xr"/><path class="v3xl5nbvt"/><path class="b95-vuh0i"/></g>`,
		"fallback": "kubai-line:car-key",
	});
}

export default Component;
