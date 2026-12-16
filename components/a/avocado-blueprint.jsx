import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/m/m8xnbnbxy.css';
import '../../css/p/pjierpbhn.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/c/cg-bu_nay.css';
import '../../css/b/b1ei72ied.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="m8xnbnbxy wm-deco"/><path class="pjierpbhn wm-deco"/><path class="rbzq4bjzv wm-deco"/><path class="cg-bu_nay wm-k"/><path class="b1ei72ied wm-a"/></g>`,
		"fallback": "withicons:avocado-blueprint",
	});
}

export default Component;
