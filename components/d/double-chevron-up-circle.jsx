import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjc4kubqp.css';
import '../../css/g/gpmhz66ee.css';
import '../../css/a/azwfhub8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qjc4kubqp"/><path class="gpmhz66ee"/><path class="azwfhub8m"/></g>`,
		"fallback": "biskit:double-chevron-up-circle",
	});
}

export default Component;
