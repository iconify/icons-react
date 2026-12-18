import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_-dr6bun.css';
import '../../css/h/hfdshdc-w.css';
import '../../css/s/sm1vf5bij.css';
import '../../css/c/ct885_sei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b_-dr6bun"/><path class="hfdshdc-w"/><path class="sm1vf5bij"/><path class="ct885_sei"/></g>`,
		"fallback": "biskit:sort-horizontal",
	});
}

export default Component;
