import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sd7n44oyp.css';
import '../../css/c/ckmyi-b5d.css';
import '../../css/a/aurw1yofh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sd7n44oyp"/><path class="ckmyi-b5d"/><path class="aurw1yofh"/></g>`,
		"fallback": "biskit:document-check",
	});
}

export default Component;
