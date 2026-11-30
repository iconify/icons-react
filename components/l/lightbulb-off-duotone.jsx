import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/ltkaxsbrc.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/l/l-3ax9chk.css';
import '../../css/c/cq3b_gbmg.css';
import '../../css/p/p2jlw3b4s.css';
import '../../css/h/h2lqqcctq.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/a/a5tgygblr.css';
import '../../css/x/x3sflacnk.css';
import '../../css/a/a3r83ly1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ltkaxsbrc"/><path class="s8-s61bjk"/><path class="l-3ax9chk"/><path class="cq3b_gbmg"/><path class="p2jlw3b4s"/><path class="h2lqqcctq"/><path class="sxs-rfblv"/><path class="a5tgygblr"/><path class="x3sflacnk"/><path class="a3r83ly1q"/></g>`,
		"fallback": "kineticons:lightbulb-off-duotone",
	});
}

export default Component;
