import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bqz12r6th.css';
import '../../css/r/r18c5jbol.css';
import '../../css/h/hz5w31bpw.css';
import '../../css/a/amczjc0-c.css';
import '../../css/t/t5v1ex5yg.css';
import '../../css/s/sit3cib7n.css';
import '../../css/r/rp67m8bno.css';
import '../../css/r/rwb_1ccku.css';
import '../../css/e/egklvac9r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bqz12r6th"/><path class="r18c5jbol"/><path class="hz5w31bpw"/><path class="amczjc0-c"/><path class="t5v1ex5yg"/><path class="sit3cib7n"/><path class="rp67m8bno"/><path class="rwb_1ccku"/><path class="egklvac9r"/></g>`,
		"fallback": "kineticons:thermometer-cold-filled",
	});
}

export default Component;
