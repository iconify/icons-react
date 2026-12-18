import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tgknal6pg.css';
import '../../css/i/ixf89oezp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tgknal6pg"/><path class="ixf89oezp"/></g>`,
		"fallback": "nodo:pillow",
	});
}

export default Component;
