import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/v/v-p34bbzm.css';
import '../../css/l/lunawrfkk.css';
import '../../css/d/dlutgacca.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="v-p34bbzm"/><path class="lunawrfkk"/><path class="dlutgacca"/>`,
		"fallback": "flag:pa-1x1",
	});
}

export default Component;
