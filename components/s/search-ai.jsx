import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wtpi3v12a.css';
import '../../css/u/u9hxcl_5n.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wtpi3v12a"/><path class="u9hxcl_5n"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:search-ai",
	});
}

export default Component;
