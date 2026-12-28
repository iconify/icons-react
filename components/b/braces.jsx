import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/koh0f9dpi.css';
import '../../css/u/uvynk49pd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="koh0f9dpi"/><path class="uvynk49pd"/></g>`,
		"fallback": "kubai-line:braces",
	});
}

export default Component;
