import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x7u4zea6h.css';
import '../../css/h/hlu85ipeu.css';
import '../../css/g/gskxdgb5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x7u4zea6h"/><path class="hlu85ipeu"/><path class="gskxdgb5q"/></g>`,
		"fallback": "fmicon:timer-2-outline",
	});
}

export default Component;
