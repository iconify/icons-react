import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/i2uf6bbaf.css';
import '../../css/i/ibg4ng8gr.css';
import '../../css/n/njsjraczl.css';
import '../../css/d/d--y_xb3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="i2uf6bbaf"/><path class="ibg4ng8gr"/><path class="njsjraczl"/><path class="d--y_xb3d"/></g>`,
		"fallback": "matita:chart-bar-decreasing",
	});
}

export default Component;
