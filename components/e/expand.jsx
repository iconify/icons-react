import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qfktsob-o.css';
import '../../css/w/wbmt31bfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qfktsob-o"/><path class="wbmt31bfu"/></g>`,
		"fallback": "kubai-line:expand",
	});
}

export default Component;
