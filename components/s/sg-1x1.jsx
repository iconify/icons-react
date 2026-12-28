import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/j/jnjlxzj0j.css';
import '../../css/y/ymjozhfxa.css';
import '../../css/w/wlat74v8m.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="jnjlxzj0j"/><path class="ymjozhfxa"/><path class="wlat74v8m"/>`,
		"fallback": "flag:sg-1x1",
	});
}

export default Component;
