import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/ewfdmco-a.css';
import '../../css/v/v-x6f6u7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ewfdmco-a"/><path class="v-x6f6u7i"/></g>`,
		"fallback": "kubai-line:regex",
	});
}

export default Component;
