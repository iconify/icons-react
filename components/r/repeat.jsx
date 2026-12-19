import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pm5na9bei.css';
import '../../css/l/laem-9b3v.css';
import '../../css/t/th9qmlkbb.css';
import '../../css/k/kfnupei0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="pm5na9bei"/><path class="laem-9b3v"/><path class="th9qmlkbb"/><path class="kfnupei0x"/></g>`,
		"fallback": "fmicon:repeat",
	});
}

export default Component;
