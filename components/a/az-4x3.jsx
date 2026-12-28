import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nwbi1vbrh.css';
import '../../css/f/f6ffxbbbx.css';
import '../../css/p/psy8j1bkc.css';
import '../../css/o/o7ponvbqs.css';
import '../../css/h/h51ojdbou.css';
import '../../css/k/k766te8iw.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nwbi1vbrh"/><path class="f6ffxbbbx"/><path class="psy8j1bkc"/><circle class="o7ponvbqs"/><circle class="h51ojdbou"/><path class="k766te8iw"/>`,
		"fallback": "flag:az-4x3",
	});
}

export default Component;
