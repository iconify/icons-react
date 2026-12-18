import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wugtiwm7n.css';
import '../../css/i/is6_vcctw.css';
import '../../css/l/lqy2jz9st.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wugtiwm7n"/><path class="is6_vcctw"/><path class="lqy2jz9st"/></g>`,
		"fallback": "kubai-line:panels-top-left",
	});
}

export default Component;
