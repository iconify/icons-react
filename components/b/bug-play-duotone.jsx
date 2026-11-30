import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/c/c7bvh2b5b.css';
import '../../css/d/dbski5boh.css';
import '../../css/s/sf-ubub1v.css';
import '../../css/x/xmqy0qw-y.css';
import '../../css/x/xkgdk0biw.css';
import '../../css/w/w6qenigct.css';
import '../../css/x/xran2cchf.css';
import '../../css/r/r1z-n9bwd.css';
import '../../css/p/pf7yb7xcq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="c7bvh2b5b"/><path class="dbski5boh"/><path class="sf-ubub1v"/><path class="xmqy0qw-y"/><path class="xkgdk0biw"/><path class="w6qenigct"/><path class="xran2cchf"/><path class="r1z-n9bwd"/><path class="pf7yb7xcq"/></g>`,
		"fallback": "kineticons:bug-play-duotone",
	});
}

export default Component;
