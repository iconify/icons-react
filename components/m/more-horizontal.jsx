import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cxjf4bc6z.css';
import '../../css/y/yewkh3b9f.css';
import '../../css/l/lss9-8b3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cxjf4bc6z"/><path class="yewkh3b9f"/><path class="lss9-8b3l"/></g>`,
		"fallback": "kineticons:more-horizontal",
	});
}

export default Component;
