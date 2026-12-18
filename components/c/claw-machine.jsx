import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kqp8bdpkm.css';
import '../../css/s/sqk0fkyzt.css';
import '../../css/a/aegjgvqnp.css';
import '../../css/b/b4gb8g23m.css';
import '../../css/d/dq-zcxb3w.css';
import '../../css/w/wpp-hpbxd.css';
import '../../css/x/xrant9b7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="kqp8bdpkm"/><line x1="3.5" x2="20.5" y1="15.5" y2="15.5"/><line x1="12" x2="12" y1="2.75" y2="4.5"/><rect class="sqk0fkyzt"/><path class="aegjgvqnp"/><circle class="b4gb8g23m"/><circle class="dq-zcxb3w"/><rect class="wpp-hpbxd"/><line x1="16" x2="16" y1="19.75" y2="18.25"/><circle class="xrant9b7t"/></g>`,
		"fallback": "nodo:claw-machine",
	});
}

export default Component;
