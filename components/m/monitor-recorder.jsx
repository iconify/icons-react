import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zhc-b6bfc.css';
import '../../css/c/cwv67n-ve.css';
import '../../css/q/qqk_ynb0i.css';
import '../../css/l/lgu-s5bfi.css';
import '../../css/o/ovkh3pb7f.css';
import '../../css/g/g_z8fkbez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zhc-b6bfc"/><path class="cwv67n-ve"/><path class="qqk_ynb0i"/><path class="lgu-s5bfi"/><path class="ovkh3pb7f"/><path class="g_z8fkbez"/></g>`,
		"fallback": "fmicon:monitor-recorder",
	});
}

export default Component;
