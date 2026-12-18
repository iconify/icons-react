import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ytn097v8u.css';
import '../../css/k/krtz2m_gw.css';
import '../../css/a/a3xwtdbwi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ytn097v8u"/><path class="krtz2m_gw"/><path class="a3xwtdbwi"/></g>`,
		"fallback": "nodo:fingerprint",
	});
}

export default Component;
