import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/om4lnzbpu.css';
import '../../css/o/oth6djvqp.css';
import '../../css/a/ancfnub6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="om4lnzbpu"/><path class="oth6djvqp"/><path class="ancfnub6u"/></g>`,
		"fallback": "biskit:split-view",
	});
}

export default Component;
