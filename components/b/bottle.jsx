import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skfo9zbsv.css';
import '../../css/y/yog9-rb1t.css';
import '../../css/i/io-pt5bwq.css';
import '../../css/a/an3jsg3dw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="skfo9zbsv"/><path class="yog9-rb1t"/><path class="io-pt5bwq"/><path class="an3jsg3dw"/></g>`,
		"fallback": "biskit:bottle",
	});
}

export default Component;
