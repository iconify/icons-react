import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ye739bb0f.css';
import '../../css/n/npdzfjwvo.css';
import '../../css/p/pntyrac0w.css';
import '../../css/k/k09g44bnx.css';
import '../../css/d/do4h6t6xy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ye739bb0f"/><path class="npdzfjwvo"/><path class="pntyrac0w"/><path class="k09g44bnx"/><path class="do4h6t6xy"/></g>`,
		"fallback": "matita:tornado",
	});
}

export default Component;
