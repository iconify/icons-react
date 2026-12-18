import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ak3rnzb6e.css';
import '../../css/q/qqyft6ipz.css';
import '../../css/o/obu6u-phd.css';
import '../../css/p/puc76rbqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ak3rnzb6e"/><path class="qqyft6ipz"/><path class="obu6u-phd"/><path class="puc76rbqt"/></g>`,
		"fallback": "biskit:ship",
	});
}

export default Component;
