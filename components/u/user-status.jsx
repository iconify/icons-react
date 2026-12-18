import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aqg1kb5nj.css';
import '../../css/q/qmdat7cxz.css';
import '../../css/t/tjdodkbgk.css';
import '../../css/b/b2vzpybzx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aqg1kb5nj"/><circle class="qmdat7cxz"/><path class="tjdodkbgk"/><circle class="b2vzpybzx"/></g>`,
		"fallback": "nodo:user-status",
	});
}

export default Component;
