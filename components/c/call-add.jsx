import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ia8-hnlkc.css';
import '../../css/r/rxi7iwbfw.css';
import '../../css/n/n97d7xeyd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ia8-hnlkc"/><path class="rxi7iwbfw"/><path class="n97d7xeyd"/></g>`,
		"fallback": "biskit:call-add",
	});
}

export default Component;
