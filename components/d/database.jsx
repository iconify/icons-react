import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jqmmog9iu.css';
import '../../css/k/kr1k50khx.css';
import '../../css/x/xexcdgcri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jqmmog9iu"/><path class="kr1k50khx"/><path class="xexcdgcri"/></g>`,
		"fallback": "biskit:database",
	});
}

export default Component;
