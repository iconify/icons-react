import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/r/r4275_kup.css';
import '../../css/y/yknhombwv.css';
import '../../css/o/oe0qopjjj.css';
import '../../css/b/bfjykzbtv.css';
import '../../css/j/jcwwa8lfs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="r4275_kup wm-deco"/><path class="wm-deco yknhombwv"/><path class="oe0qopjjj wm-deco"/><path class="bfjykzbtv wm-k"/><path class="jcwwa8lfs wm-k"/></g>`,
		"fallback": "withicons:wifi-low-blueprint",
	});
}

export default Component;
