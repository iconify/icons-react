import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/i/i-tuzskxp.css';
import '../../css/q/qkpfisbet.css';
import '../../css/l/llllunbwm.css';
import '../../css/s/sn81ksbhv.css';
import '../../css/t/twbzz187n.css';
import '../../css/z/zi5o5mbba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="i-tuzskxp wm-deco"/><path class="qkpfisbet wm-deco"/><path class="llllunbwm wm-k"/><path class="sn81ksbhv wm-k"/><path class="twbzz187n wm-a"/><path class="wm-a zi5o5mbba"/></g>`,
		"fallback": "withicons:trumpet-blueprint",
	});
}

export default Component;
