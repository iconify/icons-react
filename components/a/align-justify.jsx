import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uqzgrzbdo.css';
import '../../css/y/y6v2fmqxx.css';
import '../../css/z/zvwj1nbbq.css';
import '../../css/a/asiyx6b6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uqzgrzbdo"/><path class="y6v2fmqxx"/><path class="zvwj1nbbq"/><path class="asiyx6b6t"/></g>`,
		"fallback": "kubai-line:align-justify",
	});
}

export default Component;
