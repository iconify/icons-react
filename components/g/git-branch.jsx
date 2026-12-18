import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_n4-zbul.css';
import '../../css/j/j1qhw3jqq.css';
import '../../css/v/vizt0bb6d.css';
import '../../css/p/p9zo7qrsa.css';
import '../../css/e/ec2ym7oxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g_n4-zbul"/><path class="j1qhw3jqq"/><path class="vizt0bb6d"/><path class="p9zo7qrsa"/><path class="ec2ym7oxn"/></g>`,
		"fallback": "biskit:git-branch",
	});
}

export default Component;
