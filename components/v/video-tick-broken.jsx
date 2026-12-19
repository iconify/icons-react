import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z6l425bto.css';
import '../../css/j/j4chd6zrg.css';
import '../../css/p/p2-3a0fmk.css';
import '../../css/i/i8m5rhb5x.css';
import '../../css/d/dfe1cvb9j.css';
import '../../css/g/gdpt4zdfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z6l425bto"/><path class="j4chd6zrg"/><path class="p2-3a0fmk"/><path class="i8m5rhb5x"/><path class="dfe1cvb9j"/><path class="gdpt4zdfu"/></g>`,
		"fallback": "fmicon:video-tick-broken",
	});
}

export default Component;
