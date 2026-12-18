import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/llz5onbva.css';
import '../../css/g/g12dszpqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="llz5onbva"/><path class="g12dszpqu"/></g>`,
		"fallback": "biskit:sun-fog",
	});
}

export default Component;
