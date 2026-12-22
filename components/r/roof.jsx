import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ywowgzben.css';
import '../../css/v/v9y7p1-ph.css';
import '../../css/i/i6hh3vbpk.css';
import '../../css/c/c_hsihbbs.css';
import '../../css/a/a5649qb6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ywowgzben"/><path class="v9y7p1-ph"/><path class="i6hh3vbpk"/><path class="c_hsihbbs"/><path class="a5649qb6g"/></g>`,
		"fallback": "matita:roof",
	});
}

export default Component;
