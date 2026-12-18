import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dw7_y9yvk.css';
import '../../css/g/gi-rp4b4k.css';
import '../../css/l/l58sfsrmu.css';
import '../../css/l/lyh933b5e.css';
import '../../css/q/qe35tgbym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dw7_y9yvk"/><path class="gi-rp4b4k"/><circle class="l58sfsrmu"/><circle class="lyh933b5e"/><path class="qe35tgbym"/></g>`,
		"fallback": "nodo:bear",
	});
}

export default Component;
