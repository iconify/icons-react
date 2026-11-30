import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jdytblb5v.css';
import '../../css/y/yhki0nb8b.css';
import '../../css/c/cum13zblj.css';
import '../../css/z/zi_apfg7r.css';
import '../../css/h/howu17_nj.css';
import '../../css/l/lyjh-sarx.css';
import '../../css/d/dno4hnboq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jdytblb5v"/><path class="yhki0nb8b"/><path class="cum13zblj"/><path class="zi_apfg7r"/><path class="howu17_nj"/><path class="yhki0nb8b"/><path class="lyjh-sarx"/><path class="dno4hnboq"/></g>`,
		"fallback": "kineticons:mosque-duotone",
	});
}

export default Component;
