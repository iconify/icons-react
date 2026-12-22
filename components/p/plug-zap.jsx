import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/x002rhqut.css';
import '../../css/i/i0z9grogg.css';
import '../../css/e/eb1k3pb4l.css';
import '../../css/a/a1c8i2j2s.css';
import '../../css/n/ngjbzjbsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="x002rhqut"/><path class="i0z9grogg"/><path class="eb1k3pb4l"/><path class="a1c8i2j2s"/><path class="ngjbzjbsc"/></g>`,
		"fallback": "matita:plug-zap",
	});
}

export default Component;
