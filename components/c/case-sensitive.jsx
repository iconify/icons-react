import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qe0phfb8z.css';
import '../../css/o/o-icicc7l.css';
import '../../css/v/v9nc87bmk.css';
import '../../css/p/ph6c1xz2i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qe0phfb8z"/><path class="o-icicc7l"/><path class="v9nc87bmk"/><path class="ph6c1xz2i"/></g>`,
		"fallback": "matita:case-sensitive",
	});
}

export default Component;
