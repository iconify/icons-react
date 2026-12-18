import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lmydowbfl.css';
import '../../css/w/wqdrl0bpa.css';
import '../../css/x/xyolhw_xr.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lmydowbfl"/><path class="wqdrl0bpa"/><path class="xyolhw_xr"/>`,
		"fallback": "selfhst:kloudkit-testshed",
	});
}

export default Component;
