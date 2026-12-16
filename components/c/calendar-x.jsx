import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/p/p9ypwgl8j.css';
import '../../css/t/tfdt03hvu.css';
import '../../css/n/nbtnjvy8y.css';
import '../../css/t/tb2gjsz1v.css';
import '../../css/z/zw6ateyqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="p9ypwgl8j"/><path class="tfdt03hvu wm-shine"/><path class="nbtnjvy8y wm-k"/><path class="tb2gjsz1v wm-a"/><path class="wm-deco zw6ateyqv"/></g>`,
		"fallback": "withicons-kawaii:calendar-x",
	});
}

export default Component;
