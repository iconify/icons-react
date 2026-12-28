import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ewt24g72a.css';
import '../../css/w/w7khvogeo.css';
import '../../css/r/r3e6gupun.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ewt24g72a"/><path class="w7khvogeo"/><path class="r3e6gupun"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:paint-bucket-ai",
	});
}

export default Component;
