import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kq_3i6x2l.css';
import '../../css/z/zo-dflf9w.css';
import '../../css/g/go9qz1b6r.css';
import '../../css/r/rnpd2kbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kq_3i6x2l"/><path class="zo-dflf9w"/></g><path class="go9qz1b6r"/><path class="rnpd2kbvx"/></g>`,
		"fallback": "fmicon:folder-favorite-duotone",
	});
}

export default Component;
