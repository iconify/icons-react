import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v_uknxb1k.css';
import '../../css/t/tjt73ktlv.css';
import '../../css/n/nc643hs9x.css';
import '../../css/y/yg85erb1e.css';
import '../../css/x/x40hogbtw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v_uknxb1k"/><path class="tjt73ktlv"/><path class="nc643hs9x"/><path class="yg85erb1e"/><path class="x40hogbtw"/></g>`,
		"fallback": "fmicon:microphone-2-broken",
	});
}

export default Component;
