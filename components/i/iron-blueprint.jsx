import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/r/runeecbxb.css';
import '../../css/j/jl091ybta.css';
import '../../css/j/jh6evf9xk.css';
import '../../css/k/kka7g1suo.css';
import '../../css/g/gn36r-bzt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="runeecbxb wm-deco"/><path class="jl091ybta wm-deco"/><path class="jh6evf9xk wm-k"/><circle class="kka7g1suo wm-k"/><path class="gn36r-bzt wm-a"/></g>`,
		"fallback": "withicons:iron-blueprint",
	});
}

export default Component;
