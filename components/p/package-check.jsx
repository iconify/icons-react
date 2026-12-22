import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/axi9z-bux.css';
import '../../css/u/u9pthiblk.css';
import '../../css/r/rg5iqm62k.css';
import '../../css/r/ra-ll-w-x.css';
import '../../css/j/jx33-mboq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="axi9z-bux"/><path class="u9pthiblk"/><path class="rg5iqm62k"/><path class="ra-ll-w-x"/><path class="jx33-mboq"/></g>`,
		"fallback": "matita:package-check",
	});
}

export default Component;
