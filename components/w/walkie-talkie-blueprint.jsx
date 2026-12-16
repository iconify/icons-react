import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/c/ckujerk8b.css';
import '../../css/x/x62ugxbjx.css';
import '../../css/f/f22o3bcfn.css';
import '../../css/k/k0_nxpidl.css';
import '../../css/e/edrhn5b6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="ckujerk8b wm-deco"/><path class="wm-deco x62ugxbjx"/><path class="f22o3bcfn wm-deco"/><path class="k0_nxpidl wm-k"/><path class="edrhn5b6n wm-a"/></g>`,
		"fallback": "withicons:walkie-talkie-blueprint",
	});
}

export default Component;
