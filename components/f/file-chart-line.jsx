import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qmgck20fu.css';
import '../../css/u/uzdl_1bxw.css';
import '../../css/g/gvunfcbkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qmgck20fu"/><path class="uzdl_1bxw"/><path class="gvunfcbkz"/></g>`,
		"fallback": "matita:file-chart-line",
	});
}

export default Component;
