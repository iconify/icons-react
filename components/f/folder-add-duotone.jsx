import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kq_3i6x2l.css';
import '../../css/g/ga2wwnber.css';
import '../../css/o/o42lqc1wb.css';
import '../../css/e/ep3l24__x.css';
import '../../css/r/rnpd2kbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kq_3i6x2l"/><path class="ga2wwnber"/></g><path class="o42lqc1wb"/><path class="ep3l24__x"/><path class="rnpd2kbvx"/></g>`,
		"fallback": "fmicon:folder-add-duotone",
	});
}

export default Component;
