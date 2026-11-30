import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/okg_glqit.css';
import '../../css/u/u9-kw4fur.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="okg_glqit"/><path class="u9-kw4fur"/></g>`,
		"fallback": "kubai-line:case-sensitive",
	});
}

export default Component;
