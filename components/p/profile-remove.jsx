import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ukiqnejlh.css';
import '../../css/j/jzndzkbjz.css';
import '../../css/n/nowwtabic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ukiqnejlh"/><path class="jzndzkbjz"/><path class="nowwtabic"/></g>`,
		"fallback": "fmicon:profile-remove",
	});
}

export default Component;
