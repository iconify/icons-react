import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xyob15ncd.css';
import '../../css/w/wlaz_3oqk.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xyob15ncd"/><path class="wlaz_3oqk"/>`,
		"fallback": "selfhst:freellmapi-dark",
	});
}

export default Component;
