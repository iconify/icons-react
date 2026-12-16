import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/ap5qx-j2v.css';
import '../../css/h/hpydr8frw.css';
import '../../css/p/p0eg-sxuc.css';
import '../../css/w/w9_5j6tdx.css';
import '../../css/t/tcn4p-byu.css';
import '../../css/t/tn78flbao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ap5qx-j2v wm-shadow"/><path class="hpydr8frw"/><path class="p0eg-sxuc"/><path class="w9_5j6tdx"/><path class="tcn4p-byu"/><path class="tn78flbao"/></g>`,
		"fallback": "withicons-retro:hand-metal",
	});
}

export default Component;
