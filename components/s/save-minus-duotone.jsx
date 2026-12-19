import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vdfn3ibgu.css';
import '../../css/a/a8835xb0o.css';
import '../../css/x/xp8du69qo.css';
import '../../css/g/gge_gxbei.css';
import '../../css/s/s-zai9bjh.css';
import '../../css/u/u6dgveb6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vdfn3ibgu"/><path class="a8835xb0o"/><path class="xp8du69qo"/></g><path class="gge_gxbei"/><path class="s-zai9bjh"/><path class="u6dgveb6o"/></g>`,
		"fallback": "fmicon:save-minus-duotone",
	});
}

export default Component;
