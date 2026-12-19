import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h9qem08xd.css';
import '../../css/j/jda8w9bgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h9qem08xd"/><path class="jda8w9bgo"/></g>`,
		"fallback": "fmicon:link-2",
	});
}

export default Component;
