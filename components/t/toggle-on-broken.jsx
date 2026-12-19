import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zzver1bzk.css';
import '../../css/w/w-03d_nqd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zzver1bzk"/><path class="w-03d_nqd"/></g>`,
		"fallback": "fmicon:toggle-on-broken",
	});
}

export default Component;
