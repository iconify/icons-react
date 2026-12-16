import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/tl1rheb1s.css';
import '../../css/x/x1cc3-bus.css';
import '../../css/o/of79m8obe.css';
import '../../css/c/c6t6o00yx.css';
import '../../css/s/smgmww8ya.css';
import '../../css/d/dytow9q7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="tl1rheb1s wm-shadow"/><path class="wm-shadow x1cc3-bus"/><path class="of79m8obe"/><path class="c6t6o00yx"/><path class="smgmww8ya"/><path class="dytow9q7c"/></g>`,
		"fallback": "withicons-brutal:mic-vocal",
	});
}

export default Component;
