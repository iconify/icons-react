import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t9t52_bft.css';
import '../../css/z/z393uyv3u.css';
import '../../css/l/lzbnhdcpb.css';
import '../../css/x/xe6ytgb0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t9t52_bft"/><path class="z393uyv3u"/><path class="lzbnhdcpb"/><path class="xe6ytgb0i"/></g>`,
		"fallback": "kubai-line:book-open-text",
	});
}

export default Component;
