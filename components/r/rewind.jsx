import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/aq2zwm-rz.css';
import '../../css/b/bhwf62l7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="aq2zwm-rz"/><path class="bhwf62l7g"/></g>`,
		"fallback": "matita:rewind",
	});
}

export default Component;
