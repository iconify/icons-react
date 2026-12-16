import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vj-7lcbqf.css';
import '../../css/b/buuliwbmt.css';
import '../../css/p/pflzjj0hj.css';
import '../../css/y/ys3ui4bef.css';
import '../../css/o/odv2fce2q.css';
import '../../css/q/qb-vtac7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vj-7lcbqf wm-k"/><path class="buuliwbmt wm-k"/><path class="pflzjj0hj wm-k"/><path class="wm-a ys3ui4bef"/><path class="odv2fce2q wm-a"/><path class="qb-vtac7g wm-a"/></g>`,
		"fallback": "withicons-anime:list-collapse",
	});
}

export default Component;
