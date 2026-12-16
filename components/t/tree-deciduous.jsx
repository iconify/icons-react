import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xz6hfacqi.css';
import '../../css/p/ps40s5bkz.css';
import '../../css/k/k3qo5rbbo.css';
import '../../css/s/sm74rkp7i.css';
import '../../css/w/wb3c7x6fa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="xz6hfacqi"/><path class="ps40s5bkz wm-shine"/><path class="k3qo5rbbo wm-k"/><path class="sm74rkp7i wm-a"/><path class="wb3c7x6fa wm-deco"/></g>`,
		"fallback": "withicons-kawaii:tree-deciduous",
	});
}

export default Component;
