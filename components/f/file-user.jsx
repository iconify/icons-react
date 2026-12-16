import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lgataimzp.css';
import '../../css/t/tgf53nb1w.css';
import '../../css/c/cra71cb3k.css';
import '../../css/c/cq0y0pbyf.css';
import '../../css/h/hi9j8rbcz.css';
import '../../css/y/ygxji2bhx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="lgataimzp wm-k"/><path class="tgf53nb1w wm-deco"/><path class="cra71cb3k wm-k"/><path class="cq0y0pbyf wm-k"/><path class="hi9j8rbcz wm-shadow"/><path class="wm-shine ygxji2bhx"/></g>`,
		"fallback": "withicons-valentine:file-user",
	});
}

export default Component;
