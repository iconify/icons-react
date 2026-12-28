import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b85epubpc.css';
import '../../css/z/zcfwnxp1b.css';
import '../../css/k/kdn1bv0pe.css';
import '../../css/z/z9s71613p.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b85epubpc"/><path class="zcfwnxp1b"/><path class="kdn1bv0pe"/><path class="z9s71613p"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:git-pull-request-ai",
	});
}

export default Component;
