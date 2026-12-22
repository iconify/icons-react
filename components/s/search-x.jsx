import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/ww_anqyal.css';
import '../../css/e/eflfkdq7m.css';
import '../../css/d/d46mbib5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ww_anqyal"/><path class="eflfkdq7m"/><path class="d46mbib5n"/></g>`,
		"fallback": "matita:search-x",
	});
}

export default Component;
