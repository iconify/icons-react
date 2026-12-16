import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wjpcdrbil.css';
import '../../css/d/do_gaobru.css';
import '../../css/r/ru6iwwbio.css';
import '../../css/b/b00r775cu.css';
import '../../css/x/xpro6_72j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wjpcdrbil"/><path class="do_gaobru"/><path class="ru6iwwbio wm-shine"/><path class="b00r775cu wm-k"/><path class="wm-a xpro6_72j"/></g>`,
		"fallback": "withicons-kawaii:certificate",
	});
}

export default Component;
