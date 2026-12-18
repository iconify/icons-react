import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qmtvlrbow.css';
import '../../css/b/b7sorh22d.css';
import '../../css/h/hg1i4gbic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qmtvlrbow"/><path class="b7sorh22d"/><line x1="9" x2="9" y1="17.5" y2="21"/><path class="hg1i4gbic"/></g>`,
		"fallback": "nodo:ai-voice",
	});
}

export default Component;
