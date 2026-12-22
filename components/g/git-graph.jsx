import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bawju986d.css';
import '../../css/a/axxez2bgo.css';
import '../../css/f/fsb42jf2u.css';
import '../../css/p/ptp8evb5u.css';
import '../../css/q/qpuk6ng2n.css';
import '../../css/k/kxt9a45qy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="bawju986d"/><path class="axxez2bgo"/><path class="fsb42jf2u"/><path class="ptp8evb5u"/><path class="qpuk6ng2n"/><path class="kxt9a45qy"/></g>`,
		"fallback": "matita:git-graph",
	});
}

export default Component;
