import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uv0u7hb1k.css';
import '../../css/v/vsj1g5brd.css';
import '../../css/z/z0w9sybvh.css';
import '../../css/y/ye7yy_whj.css';
import '../../css/a/atq4wsoea.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uv0u7hb1k"/><path class="vsj1g5brd"/><path class="z0w9sybvh"/><path class="ye7yy_whj"/><path class="atq4wsoea"/></g>`,
		"fallback": "kubai-line:share-2",
	});
}

export default Component;
