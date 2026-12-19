import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ezndfvp5n.css';
import '../../css/m/mbo573e-e.css';
import '../../css/t/ttqqrudfk.css';
import '../../css/v/v0-jwtvvp.css';
import '../../css/b/b9jgcpe9s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ezndfvp5n"/><path class="mbo573e-e"/><path class="ttqqrudfk"/><path class="v0-jwtvvp"/><path class="b9jgcpe9s"/></g>`,
		"fallback": "fmicon:gallery-export-outline",
	});
}

export default Component;
