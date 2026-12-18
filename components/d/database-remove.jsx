import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w2cbqkb-a.css';
import '../../css/b/bl0mtlbzd.css';
import '../../css/i/ipw-5peut.css';
import '../../css/f/fnvguz9wg.css';
import '../../css/y/yf7z4lzri.css';
import '../../css/d/dsp129bsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w2cbqkb-a"/><path class="bl0mtlbzd"/><path class="ipw-5peut"/><path class="fnvguz9wg"/><path class="yf7z4lzri"/><path class="dsp129bsy"/></g>`,
		"fallback": "biskit:database-remove",
	});
}

export default Component;
