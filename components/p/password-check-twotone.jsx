import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gc487zblb.css';
import '../../css/x/xkv5q21rc.css';
import '../../css/o/om4lnzbpu.css';
import '../../css/k/kam-yqyoc.css';
import '../../css/h/hmf504phw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gc487zblb"/><path class="xkv5q21rc"/><path class="om4lnzbpu"/><path class="kam-yqyoc"/><path class="hmf504phw"/></g>`,
		"fallback": "fmicon:password-check-twotone",
	});
}

export default Component;
