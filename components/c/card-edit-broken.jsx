import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d_sd8sbrf.css';
import '../../css/o/oilpl36ld.css';
import '../../css/f/fldn26bwk.css';
import '../../css/u/uy81ycb1r.css';
import '../../css/h/hsdmwm00v.css';
import '../../css/y/ypwx3jbck.css';
import '../../css/w/wl2nvibfr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d_sd8sbrf"/><path class="oilpl36ld"/><path class="fldn26bwk"/><path class="uy81ycb1r"/><path class="hsdmwm00v"/><path class="ypwx3jbck"/><path class="wl2nvibfr"/></g>`,
		"fallback": "fmicon:card-edit-broken",
	});
}

export default Component;
