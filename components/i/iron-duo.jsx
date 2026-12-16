import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gim8v0bkl.css';
import '../../css/p/pcxne641m.css';
import '../../css/x/xcmoc5ezy.css';
import '../../css/y/yjwe5ec4m.css';
import '../../css/o/o_ctfac9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gim8v0bkl wm-k"/><path class="pcxne641m wm-k"/><path class="wm-k xcmoc5ezy"/><path class="wm-k yjwe5ec4m"/><path class="o_ctfac9w wm-a"/></g>`,
		"fallback": "withicons:iron-duo",
	});
}

export default Component;
