import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/rkken_pys.css';
import '../../css/b/bio_dgb5w.css';
import '../../css/b/ba9th1brk.css';
import '../../css/d/dje4ht_yz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="rkken_pys"/><path class="bio_dgb5w"/></g><path class="ba9th1brk"/><path class="dje4ht_yz"/></g>`,
		"fallback": "fmicon:html-5-duotone",
	});
}

export default Component;
