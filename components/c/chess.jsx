import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lwq7_5r5f.css';
import '../../css/x/xifygebcc.css';
import '../../css/o/ov1z-6bpe.css';
import '../../css/u/uxkzsjbve.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lwq7_5r5f"/><path class="xifygebcc"/><path class="ov1z-6bpe"/><path class="uxkzsjbve"/></g>`,
		"fallback": "biskit:chess",
	});
}

export default Component;
