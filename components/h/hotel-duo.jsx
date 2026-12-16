import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/ntcge79lp.css';
import '../../css/h/h-ww1sb0a.css';
import '../../css/d/dmiix0wwh.css';
import '../../css/b/bv-vceqgf.css';
import '../../css/y/y0px0vsqx.css';
import '../../css/f/fsnfx25hs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ntcge79lp"/><path class="h-ww1sb0a"/><path class="dmiix0wwh wm-deco"/><path class="bv-vceqgf wm-deco"/><path class="y0px0vsqx"/><path class="fsnfx25hs wm-a"/></g>`,
		"fallback": "withicons:hotel-duo",
	});
}

export default Component;
