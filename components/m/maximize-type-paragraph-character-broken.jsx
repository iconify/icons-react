import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/swhxccbhb.css';
import '../../css/c/cidikfavb.css';
import '../../css/z/zfcua5blt.css';
import '../../css/c/cr7xcywzq.css';
import '../../css/z/zzpwdmbdo.css';
import '../../css/e/er9zb-ban.css';
import '../../css/x/x2or2idab.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="swhxccbhb"/><path class="cidikfavb"/><path class="zfcua5blt"/><path class="cr7xcywzq"/><path class="zzpwdmbdo"/><path class="er9zb-ban"/><path class="x2or2idab"/></g>`,
		"fallback": "fmicon:maximize-type-paragraph-character-broken",
	});
}

export default Component;
