import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/e3nkds47g.css';
import '../../css/j/j9lu6p-_v.css';
import '../../css/s/so3bzybsu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="e3nkds47g"/><path class="j9lu6p-_v"/><path class="so3bzybsu"/></g>`,
		"fallback": "matita:file-up",
	});
}

export default Component;
