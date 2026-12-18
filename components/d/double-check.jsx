import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/emhp7cb1n.css';
import '../../css/d/drbok0bnn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="emhp7cb1n"/><path class="drbok0bnn"/></g>`,
		"fallback": "biskit:double-check",
	});
}

export default Component;
