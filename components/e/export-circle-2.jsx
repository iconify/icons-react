import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hlv0crvyh.css';
import '../../css/g/g3g95wb_r.css';
import '../../css/z/zfeaaei1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hlv0crvyh"/><path class="g3g95wb_r"/><path class="zfeaaei1w"/></g>`,
		"fallback": "biskit:export-circle-2",
	});
}

export default Component;
