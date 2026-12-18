import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/odc7cobwc.css';
import '../../css/j/jkd__o1fl.css';
import '../../css/o/oh-a85bpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="odc7cobwc"/><path class="jkd__o1fl"/><path class="oh-a85bpt"/></g>`,
		"fallback": "biskit:voicemail",
	});
}

export default Component;
