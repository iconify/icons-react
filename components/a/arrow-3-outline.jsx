import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cqxmw7btw.css';
import '../../css/d/dg-7kv3yi.css';
import '../../css/m/m0g-zbbph.css';
import '../../css/k/k49n1bboz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cqxmw7btw"/><path class="dg-7kv3yi"/><path class="m0g-zbbph"/><path class="k49n1bboz"/></g>`,
		"fallback": "fmicon:arrow-3-outline",
	});
}

export default Component;
