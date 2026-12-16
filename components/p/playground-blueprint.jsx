import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/e938_3bum.css';
import '../../css/z/z1twcfc1j.css';
import '../../css/v/vos5ycisj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="e938_3bum wm-deco"/><path class="wm-deco z1twcfc1j"/><path class="vos5ycisj wm-k"/></g>`,
		"fallback": "withicons:playground-blueprint",
	});
}

export default Component;
