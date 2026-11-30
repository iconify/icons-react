import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/x/x4y7dp8ml.css';
import '../../css/a/av16cjb1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="x4y7dp8ml"/><path class="av16cjb1e"/></g>`,
		"fallback": "kineticons:zodiac-leo-duotone",
	});
}

export default Component;
