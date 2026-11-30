import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c9d511bhy.css';
import '../../css/y/y1m-8dy7u.css';
import '../../css/r/rxp3dn14x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c9d511bhy"/><path class="y1m-8dy7u"/><path class="rxp3dn14x"/></g>`,
		"fallback": "kineticons:upload-tray",
	});
}

export default Component;
