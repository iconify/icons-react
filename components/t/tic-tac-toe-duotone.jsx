import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/x/x64w0obso.css';
import '../../css/o/oswzfrtbd.css';
import '../../css/g/g1y67ib2s.css';
import '../../css/o/oyjqk5bct.css';
import '../../css/m/ma2zjvbux.css';
import '../../css/y/yhfh61b8r.css';
import '../../css/g/g_13rabgu.css';
import '../../css/n/n2h7gcbof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="x64w0obso"/><path class="oswzfrtbd"/><path class="g1y67ib2s"/><path class="oyjqk5bct"/><path class="ma2zjvbux"/><path class="yhfh61b8r"/><path class="g_13rabgu"/><path class="n2h7gcbof"/></g>`,
		"fallback": "kineticons:tic-tac-toe-duotone",
	});
}

export default Component;
