import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gj86z4m_n.css';
import '../../css/b/b5jsvdmlq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="gj86z4m_n"/><path class="b5jsvdmlq"/></g>`,
		"fallback": "matita:circle-chevron-left",
	});
}

export default Component;
