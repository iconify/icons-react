import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/l/l8zp1xb9f.css';
import '../../css/d/ds_u9sq7f.css';
import '../../css/d/dy0dd7blt.css';
import '../../css/y/yzi_6ub9u.css';
import '../../css/b/bh1v72iad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="l8zp1xb9f"/><path class="ds_u9sq7f"/></g><path class="dy0dd7blt"/><path class="yzi_6ub9u"/><path class="bh1v72iad"/></g>`,
		"fallback": "fmicon:celsius-cel-duotone",
	});
}

export default Component;
