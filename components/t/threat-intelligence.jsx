import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mjhx_yb_c.css';
import '../../css/a/a06t6bcqt.css';
import '../../css/g/g_pn4-6ho.css';
import '../../css/g/g5elwd1ah.css';
import '../../css/t/t5tsr7bxz.css';
import '../../css/g/gb12accwj.css';
import '../../css/x/xyiekiy5a.css';
import '../../css/s/ski2ib2yt.css';
import '../../css/g/g_21etk3v.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mjhx_yb_c"/><path class="a06t6bcqt"/><path class="g_pn4-6ho"/><path class="g5elwd1ah"/><path class="t5tsr7bxz"/><path class="gb12accwj"/><path class="xyiekiy5a"/><path class="ski2ib2yt"/><path class="g_21etk3v"/>`,
		"fallback": "gcp:threat-intelligence",
	});
}

export default Component;
