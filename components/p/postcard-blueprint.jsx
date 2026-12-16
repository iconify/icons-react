import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/z/zv9ym9-cn.css';
import '../../css/l/l00otmbzz.css';
import '../../css/c/cp6jlib5e.css';
import '../../css/u/usdx_ob3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco zv9ym9-cn"/><path class="l00otmbzz wm-deco"/><path class="cp6jlib5e wm-k"/><path class="usdx_ob3u wm-a"/></g>`,
		"fallback": "withicons:postcard-blueprint",
	});
}

export default Component;
