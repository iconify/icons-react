import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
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
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="cidikfavb"/><path class="zfcua5blt"/><path class="cr7xcywzq"/><path class="zzpwdmbdo"/><path class="er9zb-ban"/><path class="x2or2idab"/></g></g>`,
		"fallback": "fmicon:maximize-type-paragraph-character-twotone",
	});
}

export default Component;
