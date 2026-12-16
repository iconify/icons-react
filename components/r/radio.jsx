import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/z/z0bc_fbzy.css';
import '../../css/h/hsk86ueyx.css';
import '../../css/n/n6dgwgbrw.css';
import '../../css/n/nlipmcccj.css';
import '../../css/q/q08kq17fp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="z0bc_fbzy"/><path class="hsk86ueyx wm-shine"/><path class="n6dgwgbrw wm-k"/><path class="nlipmcccj wm-a"/><path class="q08kq17fp wm-deco"/></g>`,
		"fallback": "withicons-kawaii:radio",
	});
}

export default Component;
