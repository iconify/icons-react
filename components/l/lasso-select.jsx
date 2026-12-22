import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/n33qiab6a.css';
import '../../css/q/qwgxj0bkd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="n33qiab6a"/><path class="qwgxj0bkd"/></g>`,
		"fallback": "matita:lasso-select",
	});
}

export default Component;
