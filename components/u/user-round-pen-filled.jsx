import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qt6-qhbff.css';
import '../../css/a/awrphub5i.css';
import '../../css/y/yu1df4bku.css';
import '../../css/o/ogze2h14d.css';
import '../../css/j/jftc9fpkx.css';
import '../../css/x/xemszkb7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qt6-qhbff"/><path class="awrphub5i"/><path class="yu1df4bku"/><path class="ogze2h14d"/><path class="jftc9fpkx"/><path class="xemszkb7g"/></g>`,
		"fallback": "kineticons:user-round-pen-filled",
	});
}

export default Component;
