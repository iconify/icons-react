import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g89whdytj.css';
import '../../css/a/a843g0acl.css';
import '../../css/w/wzbxrmbcn.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="g89whdytj"/><path class="a843g0acl"/><path class="wzbxrmbcn"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:git-branch-ai",
	});
}

export default Component;
