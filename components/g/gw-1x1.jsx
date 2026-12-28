import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e02tnhb0p.css';
import '../../css/m/m359xebgu.css';
import '../../css/n/nzas2s0jy.css';
import '../../css/p/pc6yalb9d.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e02tnhb0p"/><path class="m359xebgu"/><path class="nzas2s0jy"/><path class="pc6yalb9d"/>`,
		"fallback": "flag:gw-1x1",
	});
}

export default Component;
