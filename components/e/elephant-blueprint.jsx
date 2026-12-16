import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/b/bndervb2u.css';
import '../../css/c/cehf_6bid.css';
import '../../css/t/tf8lsd-vf.css';
import '../../css/j/j62xxgpvs.css';
import '../../css/n/nh27yvbeu.css';
import '../../css/p/pwpumpbsh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="bndervb2u wm-deco"/><path class="cehf_6bid wm-deco"/><path class="tf8lsd-vf wm-deco"/><path class="j62xxgpvs wm-k"/><path class="nh27yvbeu wm-a"/><path class="pwpumpbsh wm-k"/></g>`,
		"fallback": "withicons:elephant-blueprint",
	});
}

export default Component;
