import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xucfwivwo.css';
import '../../css/m/m0o4h6bis.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xucfwivwo"/><path class="m0o4h6bis"/><path class="am7e-zb7u"/></g>`,
		"fallback": "nodo:package-return-clock",
	});
}

export default Component;
