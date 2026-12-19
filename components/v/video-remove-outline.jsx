import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ixuneeqvo.css';
import '../../css/b/bfaeoobfb.css';
import '../../css/y/ymq4gtb0t.css';
import '../../css/g/gyar64b7d.css';
import '../../css/v/ve9u4kace.css';
import '../../css/s/si4pbjt-e.css';
import '../../css/x/xyum5wbat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ixuneeqvo"/><path class="bfaeoobfb"/><path class="ymq4gtb0t"/><path class="gyar64b7d"/><path class="ve9u4kace"/><path class="si4pbjt-e"/><path class="xyum5wbat"/></g>`,
		"fallback": "fmicon:video-remove-outline",
	});
}

export default Component;
