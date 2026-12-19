import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w8ltx8bef.css';
import '../../css/p/pd6d82kop.css';
import '../../css/b/bipaolvxo.css';
import '../../css/j/jmofd5b2l.css';
import '../../css/l/lo3sm001f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w8ltx8bef"/><path class="pd6d82kop"/><path class="bipaolvxo"/><path class="jmofd5b2l"/><path class="lo3sm001f"/></g>`,
		"fallback": "fmicon:dropbox-bold",
	});
}

export default Component;
