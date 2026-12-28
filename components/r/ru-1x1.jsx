import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/y/y2niymbst.css';
import '../../css/i/iiw_n9bdd.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="y2niymbst"/><path class="iiw_n9bdd"/>`,
		"fallback": "flag:ru-1x1",
	});
}

export default Component;
