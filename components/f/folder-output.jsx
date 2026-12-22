import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/fah7vib-a.css';
import '../../css/s/sq_p5y2ew.css';
import '../../css/z/ztrmuk6sa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="fah7vib-a"/><path class="sq_p5y2ew"/><path class="ztrmuk6sa"/></g>`,
		"fallback": "matita:folder-output",
	});
}

export default Component;
