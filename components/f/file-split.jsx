import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c13725bgx.css';
import '../../css/m/mx5t4ln6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c13725bgx"/><path class="mx5t4ln6r"/></g>`,
		"fallback": "nodo:file-split",
	});
}

export default Component;
