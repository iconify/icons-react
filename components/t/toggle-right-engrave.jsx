import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mws2ajcub.css';
import '../../css/r/rffevhb9x.css';
import '../../css/c/c1j5p_bdj.css';
import '../../css/f/f0suxkgsl.css';
import '../../css/w/wm_ti5bmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="mws2ajcub wm-k"/><path class="rffevhb9x wm-shadow"/><path class="c1j5p_bdj wm-k"/><path class="f0suxkgsl wm-a"/><circle class="wm-a wm_ti5bmj"/></g>`,
		"fallback": "withicons:toggle-right-engrave",
	});
}

export default Component;
