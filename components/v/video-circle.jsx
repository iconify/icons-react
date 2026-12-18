import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g3mvrlrtz.css';
import '../../css/h/ha_gvac0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g3mvrlrtz"/><path class="ha_gvac0t"/></g>`,
		"fallback": "biskit:video-circle",
	});
}

export default Component;
