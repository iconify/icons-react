import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hhxdcdc6j.css';
import '../../css/x/xs7txxbus.css';
import '../../css/p/p8hpapl2k.css';
import '../../css/e/eg1t0cq7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hhxdcdc6j"/><path class="xs7txxbus"/><path class="p8hpapl2k"/><path class="eg1t0cq7g"/></g>`,
		"fallback": "fmicon:story-twotone",
	});
}

export default Component;
