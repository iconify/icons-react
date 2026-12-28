import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a_uk5mkjv.css';
import '../../css/a/ag_bj6bff.css';
import '../../css/o/ogx057blh.css';
import '../../css/q/q69o90boo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a_uk5mkjv"/><path class="ag_bj6bff"/><path class="ogx057blh"/><path class="q69o90boo"/></g>`,
		"fallback": "kubai-line:git-conflict",
	});
}

export default Component;
