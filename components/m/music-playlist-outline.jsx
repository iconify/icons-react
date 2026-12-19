import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rjzt535yu.css';
import '../../css/u/uny7bjb1m.css';
import '../../css/g/gskxdgb5q.css';
import '../../css/r/ru6drjb7l.css';
import '../../css/s/sheounb5o.css';
import '../../css/o/ohhq9y6ie.css';
import '../../css/a/agjl_6hxi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rjzt535yu"/><path class="uny7bjb1m"/><path class="gskxdgb5q"/><path class="ru6drjb7l"/><path class="sheounb5o"/><path class="ohhq9y6ie"/><path class="agjl_6hxi"/></g>`,
		"fallback": "fmicon:music-playlist-outline",
	});
}

export default Component;
