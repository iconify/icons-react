import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u29luy42p.css';
import '../../css/f/f3kezqm4l.css';
import '../../css/w/w2wsq6bui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u29luy42p"/><path class="f3kezqm4l"/><path class="w2wsq6bui"/></g>`,
		"fallback": "biskit:percent",
	});
}

export default Component;
