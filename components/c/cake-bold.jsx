import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uw_qptfgg.css';
import '../../css/w/w0kcgkyzq.css';
import '../../css/o/oc-ugbcyv.css';
import '../../css/p/p6-qjqtrw.css';
import '../../css/p/pkpb31bsh.css';
import '../../css/a/anatg_bbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uw_qptfgg"/><path class="w0kcgkyzq"/><path class="oc-ugbcyv"/><path class="p6-qjqtrw"/><path class="pkpb31bsh"/><path class="anatg_bbl"/></g>`,
		"fallback": "fmicon:cake-bold",
	});
}

export default Component;
