import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/byzvoiqmb.css';
import '../../css/d/dsqfpjb4o.css';
import '../../css/w/wn432dric.css';
import '../../css/x/xgkp9c-vt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="byzvoiqmb wm-shadow"/><path class="dsqfpjb4o wm-shadow"/><path class="wn432dric"/><path class="xgkp9c-vt"/></g>`,
		"fallback": "withicons-brutal:rabbit",
	});
}

export default Component;
