import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/ztu51jp7d.css';
import '../../css/i/idz-23jhg.css';
import '../../css/a/asmxvjbxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ztu51jp7d"/><path class="idz-23jhg"/><path class="asmxvjbxy"/></g>`,
		"fallback": "matita:file-question-mark",
	});
}

export default Component;
