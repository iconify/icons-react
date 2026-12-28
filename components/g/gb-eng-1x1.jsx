import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/q/qufsl5bwz.css';
import '../../css/o/o4eh1mxca.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="qufsl5bwz"/><path class="o4eh1mxca"/>`,
		"fallback": "flag:gb-eng-1x1",
	});
}

export default Component;
