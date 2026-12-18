import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g89whdytj.css';
import '../../css/n/nluk47bta.css';
import '../../css/u/uta0uxb4j.css';
import '../../css/w/wzbxrmbcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="g89whdytj"/><path class="nluk47bta"/><path class="uta0uxb4j"/><path class="wzbxrmbcn"/></g>`,
		"fallback": "kubai-line:git-branch",
	});
}

export default Component;
