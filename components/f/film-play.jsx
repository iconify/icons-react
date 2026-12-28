import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/f/f0rfhgzdf.css';
import '../../css/b/b54tp2bzy.css';
import '../../css/j/jkr3u6b8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="f0rfhgzdf"/><path class="b54tp2bzy"/><path class="jkr3u6b8j"/></g>`,
		"fallback": "kubai-line:film-play",
	});
}

export default Component;
