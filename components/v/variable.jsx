import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c348frpub.css';
import '../../css/f/f5ix_3boh.css';
import '../../css/t/tr74rdbxv.css';
import '../../css/b/bkld-n_gm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c348frpub"/><path class="f5ix_3boh"/><path class="tr74rdbxv"/><path class="bkld-n_gm"/></g>`,
		"fallback": "kineticons:variable",
	});
}

export default Component;
