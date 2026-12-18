import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zru7fxb3x.css';
import '../../css/d/d3dtq1l9i.css';
import '../../css/y/yur8enb0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zru7fxb3x"/><path class="d3dtq1l9i"/><path class="yur8enb0f"/></g>`,
		"fallback": "kubai-line:filter",
	});
}

export default Component;
