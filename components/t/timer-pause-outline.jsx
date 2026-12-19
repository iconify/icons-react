import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mt_2fh6gf.css';
import '../../css/h/hlu85ipeu.css';
import '../../css/g/gskxdgb5q.css';
import '../../css/r/r9zi9fbos.css';
import '../../css/p/pm1j0tufa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mt_2fh6gf"/><path class="hlu85ipeu"/><path class="gskxdgb5q"/><path class="r9zi9fbos"/><path class="pm1j0tufa"/></g>`,
		"fallback": "fmicon:timer-pause-outline",
	});
}

export default Component;
