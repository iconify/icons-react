import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zpm_0vb6h.css';
import '../../css/i/iq4ewobxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zpm_0vb6h"/><path class="iq4ewobxp"/></g>`,
		"fallback": "biskit:toggle-off",
	});
}

export default Component;
