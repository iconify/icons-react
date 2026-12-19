import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/z/zrg66ob0q.css';
import '../../css/b/b84i6sbup.css';
import '../../css/v/vwaqktb4m.css';
import '../../css/u/ums58mbxv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="zrg66ob0q"/></g><path class="b84i6sbup"/><path class="vwaqktb4m"/><path class="ums58mbxv"/></g>`,
		"fallback": "fmicon:arrow-down-2-duotone",
	});
}

export default Component;
