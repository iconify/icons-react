import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vrsa5_dkl.css';
import '../../css/w/wmabv7bth.css';
import '../../css/l/l7wbsh33c.css';
import '../../css/v/vmt5vvbhk.css';
import '../../css/x/xfyl6-ckx.css';
import '../../css/s/sfnp5ibiy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vrsa5_dkl"/><path class="wmabv7bth"/><circle class="l7wbsh33c"/><circle class="vmt5vvbhk"/><circle class="xfyl6-ckx"/><circle class="sfnp5ibiy"/></g>`,
		"fallback": "nodo:pig",
	});
}

export default Component;
