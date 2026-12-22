import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/icp-mdbnu.css';
import '../../css/k/kq923badc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="icp-mdbnu"/><path class="kq923badc"/></g>`,
		"fallback": "matita:user-circle",
	});
}

export default Component;
