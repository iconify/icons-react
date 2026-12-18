import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vfh49hb2d.css';
import '../../css/s/sm2v011bx.css';
import '../../css/o/o596nabfx.css';
import '../../css/e/e6210nbxo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vfh49hb2d"/><path class="sm2v011bx"/><path class="o596nabfx"/><path class="e6210nbxo"/></g>`,
		"fallback": "biskit:sofa",
	});
}

export default Component;
