import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h7kkpvbje.css';
import '../../css/p/p9zs9i6xd.css';
import '../../css/j/j_dgvfb4l.css';
import '../../css/b/bieq410nk.css';
import '../../css/f/f-hp2oacq.css';
import '../../css/x/x9ahn40kq.css';
import '../../css/j/jzbi-xbqf.css';
import '../../css/c/cfmgbnb5h.css';
import '../../css/e/ecyjv4xox.css';
import '../../css/k/kr-k332mg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h7kkpvbje"/><path class="p9zs9i6xd"/><path class="j_dgvfb4l"/><path class="bieq410nk"/><path class="f-hp2oacq"/><path class="x9ahn40kq"/><path class="jzbi-xbqf"/><path class="cfmgbnb5h"/><path class="ecyjv4xox"/><path class="kr-k332mg"/></g>`,
		"fallback": "kineticons:chevrons-left-right-ellipsis-duotone",
	});
}

export default Component;
