import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/di0wovb2o.css';
import '../../css/h/ho26p1ton.css';
import '../../css/e/e25llib1g.css';
import '../../css/i/ityo8lbdk.css';
import '../../css/v/vqpxswbuh.css';
import '../../css/n/njl13mmxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="di0wovb2o"/><path class="ho26p1ton"/><path class="e25llib1g"/></g><path class="ityo8lbdk"/><path class="vqpxswbuh"/><path class="njl13mmxj"/></g>`,
		"fallback": "fmicon:box-duotone",
	});
}

export default Component;
