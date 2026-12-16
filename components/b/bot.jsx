import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/iow_4ybji.css';
import '../../css/v/vgxumkbnz.css';
import '../../css/c/clmp_5pwr.css';
import '../../css/c/ce0socbtj.css';
import '../../css/v/vuihedcnx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="iow_4ybji"/><path class="vgxumkbnz"/><path class="clmp_5pwr wm-shine"/><path class="ce0socbtj wm-k"/><path class="vuihedcnx wm-a"/></g>`,
		"fallback": "withicons-kawaii:bot",
	});
}

export default Component;
