import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/spj2pebto.css';
import '../../css/q/qdzu_pusz.css';
import '../../css/z/z-xmu1hix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="spj2pebto"/><path class="qdzu_pusz"/><path class="z-xmu1hix"/></g>`,
		"fallback": "fmicon:lamp-essetional-bulk",
	});
}

export default Component;
