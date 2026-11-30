import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j2vd0ec0t.css';
import '../../css/y/yijw_3bjr.css';
import '../../css/d/d5y-5-brx.css';
import '../../css/x/xro-hqbsz.css';
import '../../css/c/c1-33bchf.css';
import '../../css/n/nxab-kxlu.css';
import '../../css/e/el0n_ccnv.css';
import '../../css/w/wew0vnk_n.css';
import '../../css/g/gtsw5xviq.css';
import '../../css/x/xao2ebc6f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j2vd0ec0t"/><path class="yijw_3bjr"/><path class="d5y-5-brx"/><path class="xro-hqbsz"/><path class="c1-33bchf"/><path class="nxab-kxlu"/><path class="el0n_ccnv"/><path class="wew0vnk_n"/><path class="gtsw5xviq"/><path class="xao2ebc6f"/></g>`,
		"fallback": "kineticons:barcode-duotone",
	});
}

export default Component;
