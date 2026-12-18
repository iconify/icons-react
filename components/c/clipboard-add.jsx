import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kki-j1gzc.css';
import '../../css/y/y_qjztbhs.css';
import '../../css/u/u9ltt-fsl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kki-j1gzc"/><path class="y_qjztbhs"/><path class="u9ltt-fsl"/></g>`,
		"fallback": "biskit:clipboard-add",
	});
}

export default Component;
