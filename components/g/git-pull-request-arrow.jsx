import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/om-39pbum.css';
import '../../css/x/xe559xbqu.css';
import '../../css/p/pflw9i09k.css';
import '../../css/f/f5hg6mbtk.css';
import '../../css/p/pzjuke11x.css';
import '../../css/t/tijs75b0p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="om-39pbum"/><path class="xe559xbqu"/><path class="pflw9i09k"/><path class="f5hg6mbtk"/><path class="pzjuke11x"/><path class="tijs75b0p"/></g>`,
		"fallback": "matita:git-pull-request-arrow",
	});
}

export default Component;
