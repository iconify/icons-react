import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/z/zttl0fbjv.css';
import '../../css/c/cunyitbme.css';
import '../../css/g/g2xclxbug.css';
import '../../css/v/voabhnyni.css';
import '../../css/n/n2tobrbou.css';
import '../../css/r/r0txhh_8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco zttl0fbjv"/><path class="cunyitbme wm-deco"/><path class="g2xclxbug wm-deco"/><path class="voabhnyni wm-k"/><path class="n2tobrbou wm-a"/><path class="r0txhh_8k wm-a"/></g>`,
		"fallback": "withicons:cable-car-blueprint",
	});
}

export default Component;
