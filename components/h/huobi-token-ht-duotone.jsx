import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/r2v2tcc-p.css';
import '../../css/r/r5nagx7xo.css';
import '../../css/j/j3zs7_o7u.css';
import '../../css/l/l3ty_h5wd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="r2v2tcc-p"/><path class="r5nagx7xo"/></g><path class="j3zs7_o7u"/><path class="l3ty_h5wd"/></g>`,
		"fallback": "fmicon:huobi-token-ht-duotone",
	});
}

export default Component;
