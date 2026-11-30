import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yyezfnbsj.css';
import '../../css/g/go0-jrb8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yyezfnbsj"/><path class="go0-jrb8j"/></g>`,
		"fallback": "kubai-line:video",
	});
}

export default Component;
