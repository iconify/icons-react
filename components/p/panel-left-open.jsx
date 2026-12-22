import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/orbbuzcvb.css';
import '../../css/f/frrtr991t.css';
import '../../css/v/vioxh0bbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="orbbuzcvb"/><path class="frrtr991t"/><path class="vioxh0bbj"/></g>`,
		"fallback": "matita:panel-left-open",
	});
}

export default Component;
