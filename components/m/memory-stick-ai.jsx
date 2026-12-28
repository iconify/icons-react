import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/imbbtvbjp.css';
import '../../css/v/v85hg6bgx.css';
import '../../css/a/ar-53dcmj.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="imbbtvbjp"/><path class="v85hg6bgx"/><path class="ar-53dcmj"/><path class="qeb0icuyk"/></g>`,
		"fallback": "kubai-line:memory-stick-ai",
	});
}

export default Component;
