import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/icz10ikhc.css';
import '../../css/g/gusl42k-i.css';
import '../../css/f/fxan3yb2k.css';
import '../../css/b/beene2b4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="icz10ikhc"/><path class="gusl42k-i"/><path class="fxan3yb2k"/><path class="beene2b4z"/></g>`,
		"fallback": "fmicon:gallery-favorite-bulk",
	});
}

export default Component;
