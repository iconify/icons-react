import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/o/o1to14b6g.css';
import '../../css/i/ia0q3cilj.css';
import '../../css/k/kbn-9ac8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="o1to14b6g"/><path class="ia0q3cilj"/><path class="kbn-9ac8u"/></g>`,
		"fallback": "fmicon:more-2-bulk",
	});
}

export default Component;
