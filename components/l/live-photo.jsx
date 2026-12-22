import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vi1-mo6xt.css';
import '../../css/q/q6j6feh9p.css';
import '../../css/z/zky8wmb8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vi1-mo6xt"/><path class="q6j6feh9p"/><path class="zky8wmb8f"/></g>`,
		"fallback": "kubai-line:live-photo",
	});
}

export default Component;
