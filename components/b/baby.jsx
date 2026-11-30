import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-h9-dbpo.css';
import '../../css/x/x0w9k7z0v.css';
import '../../css/f/fo1xl8b6r.css';
import '../../css/g/g4y231drf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="j-h9-dbpo"/><path class="x0w9k7z0v"/><path class="fo1xl8b6r"/><path class="g4y231drf"/></g>`,
		"fallback": "kubai-line:baby",
	});
}

export default Component;
