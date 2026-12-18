import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xe7bawbvg.css';
import '../../css/a/aipoqzsen.css';
import '../../css/v/vr8dwnb_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xe7bawbvg"/><path class="aipoqzsen"/><path class="vr8dwnb_t"/></g>`,
		"fallback": "kubai-line:suitcase-rolling",
	});
}

export default Component;
